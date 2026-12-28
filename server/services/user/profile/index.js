const { User } = require('../../../models')
const AppError = require('../../../errors/AppError')

exports.get = async (id) => {
  const user = await User.findByPk(id)
  if (!user) throw new AppError(404, 'User not found')
  return user
}
