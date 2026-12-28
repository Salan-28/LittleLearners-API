'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    const text = { type: Sequelize.STRING, allowNull: false }
    const number = { type: Sequelize.INTEGER, allowNull: false }

    await queryInterface.createTable('modules', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      title: text,
      slug: { ...text, unique: true },
      description: { type: Sequelize.STRING },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('modules')
  },
}
