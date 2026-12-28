'use strict'
require('dotenv').config()
const bcrypt = require('bcryptjs')

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    await queryInterface.bulkInsert('admins', [{
      username: process.env.ADMIN_USERNAME,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
      createdAt: now,
      updatedAt: now,
    }])
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('admins', { username: process.env.ADMIN_USERNAME })
  },
}
