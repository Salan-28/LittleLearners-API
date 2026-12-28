const { User, Progress } = require('../../../models')
const AppError = require('../../../errors/AppError')

exports.list = () => User.findAll({ order: [['createdAt', 'DESC']] })

exports.get = async (id) => {
  const student = await User.findByPk(id, { include: { model: Progress, as: 'progress' } })
  if (!student) throw new AppError(404, 'Student not found')
  return student
}

exports.remove = async (id) => {
  const deleted = await User.destroy({ where: { id } })
  if (!deleted) throw new AppError(404, 'Student not found')
}
