require('dotenv').config()
const express = require('express')
const cors = require('cors')
const adminRoutes = require('./server/routes/admin')
const userRoutes = require('./server/routes/user')
const { notFound, errorHandler } = require('./server/errors/errorHandler')

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/admin', adminRoutes)
app.use('/api/user', userRoutes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
