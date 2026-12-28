const loginService = require('../../services/admin/login')
const studentService = require('../../services/admin/student')
const contentService = require('../../services/admin/content')

exports.login = async (req, res) => res.json(await loginService.login(req.body))
exports.listStudents = async (req, res) => res.json(await studentService.list())
exports.getStudent = async (req, res) => res.json(await studentService.get(req.params.id))
exports.deleteStudent = async (req, res) => {
  await studentService.remove(req.params.id)
  res.status(204).end()
}
exports.listModules = async (req, res) => res.json(await contentService.list())
exports.createModule = async (req, res) => res.status(201).json(await contentService.create(req.body))
exports.updateModule = async (req, res) => res.json(await contentService.update(req.params.id, req.body))
