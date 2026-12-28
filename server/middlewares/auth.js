const jwt = require('jsonwebtoken')
const AppError = require('../errors/AppError')

// Usage: auth('admin') or auth('user')
module.exports = (role) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  let payload

  try {
    payload = jwt.verify(token, process.env.SECRET)
  } catch {
    throw new AppError(401, 'Please log in')
  }

  if (payload.role !== role) throw new AppError(403, 'Not allowed')
  req.auth = payload
  next()
}
