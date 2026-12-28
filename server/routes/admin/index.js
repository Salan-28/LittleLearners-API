const router = require('express').Router()
const rateLimit = require('express-rate-limit')
const auth = require('../../middlewares/auth')
const admin = require('../../controllers/admin')

router.post('/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }), admin.login)

router.use(auth('admin'))
router.get('/students', admin.listStudents)
router.get('/students/:id', admin.getStudent)
router.delete('/students/:id', admin.deleteStudent)
router.get('/modules', admin.listModules)
router.post('/modules', admin.createModule)
router.put('/modules/:id', admin.updateModule)

module.exports = router
