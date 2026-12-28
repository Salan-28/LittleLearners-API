const bcrypt = require('bcryptjs')
const { User } = require('../../../models')
const AppError = require('../../../errors/AppError')
const createToken = require('../../token')

const fields = ['firstName', 'lastName', 'age', 'className', 'fatherName', 'motherName', 'fatherPhone', 'motherPhone']

exports.register = async (body = {}) => {
  const username = String(body.username || '').trim().toLowerCase()
  const password = String(body.password || '')

  if (username.length < 3) throw new AppError(400, 'Username needs at least 3 characters')
  if (password.length < 8) throw new AppError(400, 'Password needs at least 8 characters')

  // Copy only the allowed fields from the request
  const data = Object.fromEntries(fields.map((field) => [field, body[field]]))
  const user = await User.create({ ...data, username, password: await bcrypt.hash(password, 10) })

  return { token: createToken(user.id, 'user'), firstName: user.firstName }
}

exports.login = async ({ username, password } = {}) => {
  if (!username || !password) throw new AppError(400, 'Username and password are required')

  const user = await User.scope('withPassword').findOne({
    where: { username: String(username).trim().toLowerCase() },
  })
  const valid = user && (await bcrypt.compare(String(password), user.password))
  if (!valid) throw new AppError(401, 'Wrong username or password')

  return { token: createToken(user.id, 'user'), firstName: user.firstName }
}
