'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    const text = { type: Sequelize.STRING, allowNull: false }
    const number = { type: Sequelize.INTEGER, allowNull: false }

    await queryInterface.createTable('admins', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      username: { ...text, unique: true },
      password: text,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('admins')
  },
}
