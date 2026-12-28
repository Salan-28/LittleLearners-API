const jwt = require('jsonwebtoken')

module.exports = (id, role) => jwt.sign({ id, role }, process.env.SECRET, { expiresIn: '1d' })
