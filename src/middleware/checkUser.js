const pool = require('../db')

async function checkUser(req, res, next) {
    const userId = req.session.userId
    if (!userId) {
        return res.status(401).json({ message: 'Please sign in' })
    }

    const { rows } = await pool.query(
        'SELECT id, name, email, status FROM users WHERE id = $1',
        [userId]
    )
    const user = rows[0]

    if (!user || user.status === 'blocked') {
        req.session.destroy(() => {
            res.clearCookie('connect.sid')
            res.status(401).json({ message: 'Your session has ended' })
        })
        return
    }

    req.user = user
    next()
}

module.exports = checkUser
