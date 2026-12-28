const { Module, Progress } = require('../../../models')
const AppError = require('../../../errors/AppError')

exports.list = (userId) => Progress.findAll({ where: { userId }, include: { model: Module, as: 'module' } })

exports.save = async (userId, { moduleSlug, score } = {}) => {
  const module = await Module.findOne({ where: { slug: String(moduleSlug) } })
  if (!module) throw new AppError(404, 'Module not found')

  const [progress] = await Progress.findOrCreate({
    where: { userId, moduleId: module.id },
    defaults: { score },
  })
  return progress.update({ score })
}
