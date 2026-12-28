const notFound = (req, res) => res.status(404).json({ message: 'Route not found' })

const errorHandler = (error, req, res, next) => {
  if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'That username is already taken' })
  }
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({ message: error.errors[0].message })
  }

  const status = error.status || 500
  if (status === 500) console.error(error)
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : error.message })
}

module.exports = { notFound, errorHandler }
