const { Tracing, User } = require('../../../models')
const AppError = require('../../../errors/AppError')

const PASS_MARK = 50 // Nursery and Kindergarten
const CLASS_PASS_MARKS = { LKG: 70, UKG: 80 }

exports.list = (userId) => Tracing.findAll({ where: { userId }, order: [['letter', 'ASC']] })

exports.save = async (userId, { letter, accuracy } = {}) => {
  if (!/^[A-Z]$/.test(letter)) throw new AppError(400, 'Letter must be A to Z')
  if (!Number.isInteger(accuracy) || accuracy < 0 || accuracy > 100) {
    throw new AppError(400, 'Accuracy must be 0 to 100')
  }

  // The previous letter must be passed first
  if (letter !== 'A') {
    const previous = String.fromCharCode(letter.charCodeAt(0) - 1)
    const done = await Tracing.findOne({ where: { userId, letter: previous, passed: true } })
    if (!done) throw new AppError(403, `Finish ${previous} first`)
  }

  // The class is read from the database, not sent by the browser
  const user = await User.findByPk(userId)
  if (!user) throw new AppError(404, 'User not found')
  const passMark = CLASS_PASS_MARKS[user.className] || PASS_MARK

  const [row] = await Tracing.findOrCreate({
    where: { userId, letter },
    defaults: { bestAccuracy: 0, attempts: 0, passed: false },
  })

  return row.update({
    bestAccuracy: Math.max(row.bestAccuracy, accuracy),
    attempts: row.attempts + 1,
    passed: row.passed || accuracy >= passMark,
  })
}
