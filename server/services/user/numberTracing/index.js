const { NumberTracing, User } = require('../../../models')
const AppError = require('../../../errors/AppError')

const PASS_MARK = 50 // Nursery and Kindergarten
const CLASS_PASS_MARKS = { LKG: 70, UKG: 80 }

exports.list = (userId) => NumberTracing.findAll({ where: { userId }, order: [['number', 'ASC']] })

exports.save = async (userId, { number, accuracy } = {}) => {
  if (!Number.isInteger(number) || number < 1 || number > 10) {
    throw new AppError(400, 'Number must be 1 to 10')
  }
  if (!Number.isInteger(accuracy) || accuracy < 0 || accuracy > 100) {
    throw new AppError(400, 'Accuracy must be 0 to 100')
  }

  // The previous number must be passed first
  if (number > 1) {
    const done = await NumberTracing.findOne({ where: { userId, number: number - 1, passed: true } })
    if (!done) throw new AppError(403, `Finish ${number - 1} first`)
  }

  // The class is read from the database, not sent by the browser
  const user = await User.findByPk(userId)
  if (!user) throw new AppError(404, 'User not found')
  const passMark = CLASS_PASS_MARKS[user.className] || PASS_MARK

  const [row] = await NumberTracing.findOrCreate({
    where: { userId, number },
    defaults: { bestAccuracy: 0, attempts: 0, passed: false },
  })

  return row.update({
    bestAccuracy: Math.max(row.bestAccuracy, accuracy),
    attempts: row.attempts + 1,
    passed: row.passed || accuracy >= passMark,
  })
}