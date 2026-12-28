const router = require('express').Router()
const rateLimit = require('express-rate-limit')
const auth = require('../../middlewares/auth')
const user = require('../../controllers/user')

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 })

router.post('/register', limiter, user.register)
router.post('/login', limiter, user.login)

router.use(auth('user'))
router.get('/profile', user.profile)
router.get('/progress', user.listProgress)
router.put('/progress', user.saveProgress)
router.get('/tracing', user.listTracing)
router.put('/tracing', user.saveTracing)
router.get('/numbers', user.listNumbers)
router.put('/numbers', user.saveNumber)

module.exports = router