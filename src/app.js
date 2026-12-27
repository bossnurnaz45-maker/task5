require('dotenv').config()
const express = require('express')
const path = require('path')
const session = require('express-session')
const pgSession = require('connect-pg-simple')(session)
const pool = require('./db')
const checkUser = require('./middleware/checkUser')

const app = express()
const PORT = process.env.PORT || 3000
const clientDist = path.join(__dirname, '..', 'client', 'dist')

app.set('trust proxy', 1)
app.use(express.json())

app.use(session({
    store: new pgSession({ pool, createTableIfMissing: true }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
    },
}))

app.use('/api', require('./routes/auth'))
app.use('/api', checkUser, require('./routes/users'))

app.use(express.static(clientDist))
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
})

app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`)
})
