const bcrypt = require('bcryptjs')
const { Admin } = require('../../../models')
const AppError = require('../../../errors/AppError')
const createToken = require('../../token')

exports.login = async ({ username, password } = {}) => {
  if (!username || !password) throw new AppError(400, 'Username and password are required')

  const admin = await Admin.findOne({ where: { username: String(username) } })
  const valid = admin && (await bcrypt.compare(String(password), admin.password))
  if (!valid) throw new AppError(401, 'Wrong username or password')

  return { token: createToken(admin.id, 'admin') }
}
