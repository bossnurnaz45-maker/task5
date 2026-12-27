const express = require('express')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const pool = require('../db')
const { sendVerificationEmail } = require('../mail')

const router = express.Router()

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body

    if (!name?.trim() || !email?.trim() || !password) {
        return res.status(400).json({ message: 'Name, e-mail and password are required' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const token = crypto.randomBytes(32).toString('hex')

    try {
        await pool.query(
            `INSERT INTO users (name, email, password_hash, verify_token)
             VALUES ($1, $2, $3, $4)`,
            [name.trim(), email.trim(), passwordHash, token]
        )
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ message: 'This e-mail is already registered' })
        }
        throw err
    }

    sendVerificationEmail(email.trim(), name.trim(), token).catch((err) => {
        console.error('Failed to send verification e-mail:', err.message)
    })

    res.status(201).json({ message: 'Registered' })
})

router.post('/login', async (req, res) => {
    const { email, password, remember } = req.body

    if (!email?.trim() || !password) {
        return res.status(400).json({ message: 'E-mail and password are required' })
    }

    const { rows } = await pool.query(
        'SELECT * FROM users WHERE LOWER(email) = LOWER($1)',
        [email.trim()]
    )
    const user = rows[0]

    const passwordOk = user && (await bcrypt.compare(password, user.password_hash))
    if (!passwordOk) {
        return res.status(400).json({ message: 'Invalid e-mail or password' })
    }
    if (user.status === 'blocked') {
        return res.status(403).json({ message: 'Your account is blocked' })
    }

    await pool.query('UPDATE users SET last_login = now() WHERE id = $1', [user.id])

    req.session.userId = user.id
    if (remember) {
        req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000
    }

    res.json({ message: 'OK' })
})

router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid')
        res.json({ message: 'Logged out' })
    })
})

router.get('/verify/:token', async (req, res) => {
    const { rowCount } = await pool.query(
        `UPDATE users
         SET status = 'active', verify_token = NULL
         WHERE verify_token = $1 AND status = 'unverified'`,
        [req.params.token]
    )

    res.redirect(`/login?verified=${rowCount > 0 ? 1 : 0}`)
})

module.exports = router
