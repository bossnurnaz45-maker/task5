const express = require('express')
const pool = require('../db')

const router = express.Router()

function getIds(req, res) {
    const { ids } = req.body
    if (!Array.isArray(ids) || ids.length === 0 || !ids.every(Number.isInteger)) {
        res.status(400).json({ message: 'Select at least one user' })
        return null
    }
    return ids
}

function plural(n) {
    return `${n} user${n === 1 ? '' : 's'}`
}

router.get('/me', (req, res) => {
    res.json(req.user)
})

router.get('/users', async (req, res) => {
    const { rows } = await pool.query(
        `SELECT id, name, email, status, last_login, created_at
         FROM users
         ORDER BY last_login DESC NULLS LAST, created_at DESC`
    )
    res.json(rows)
})

router.post('/users/block', async (req, res) => {
    const ids = getIds(req, res)
    if (!ids) return
    const { rowCount } = await pool.query(
        `UPDATE users SET status = 'blocked' WHERE id = ANY($1::int[])`,
        [ids]
    )
    res.json({ message: `${plural(rowCount)} blocked` })
})

router.post('/users/unblock', async (req, res) => {
    const ids = getIds(req, res)
    if (!ids) return
    const { rowCount } = await pool.query(
        `UPDATE users
         SET status = CASE WHEN verify_token IS NULL THEN 'active' ELSE 'unverified' END
         WHERE id = ANY($1::int[]) AND status = 'blocked'`,
        [ids]
    )
    res.json({ message: `${plural(rowCount)} unblocked` })
})

router.post('/users/delete', async (req, res) => {
    const ids = getIds(req, res)
    if (!ids) return
    const { rowCount } = await pool.query(
        'DELETE FROM users WHERE id = ANY($1::int[])',
        [ids]
    )
    res.json({ message: `${plural(rowCount)} deleted` })
})

router.post('/users/delete-unverified', async (req, res) => {
    const { rowCount } = await pool.query(
        `DELETE FROM users WHERE status = 'unverified'`
    )
    res.json({ message: `${plural(rowCount)} deleted` })
})

module.exports = router
