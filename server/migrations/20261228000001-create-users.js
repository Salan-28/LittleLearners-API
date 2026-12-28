'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    const text = { type: Sequelize.STRING, allowNull: false }
    const number = { type: Sequelize.INTEGER, allowNull: false }

    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      username: { ...text, unique: true },
      password: text,
      firstName: text,
      lastName: text,
      age: number,
      className: text,
      fatherName: text,
      motherName: text,
      fatherPhone: text,
      motherPhone: text,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users')
  },
}
