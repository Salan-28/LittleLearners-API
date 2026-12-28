const { Module } = require('../../../models')
const AppError = require('../../../errors/AppError')

exports.list = () => Module.findAll()

exports.create = ({ title, slug, description } = {}) => Module.create({ title, slug, description })

exports.update = async (id, { title, description } = {}) => {
  const module = await Module.findByPk(id)
  if (!module) throw new AppError(404, 'Module not found')
  return module.update({ title, description })
}
