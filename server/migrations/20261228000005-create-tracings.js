'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tracings', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      letter: { type: Sequelize.STRING(1), allowNull: false },
      bestAccuracy: { type: Sequelize.INTEGER, allowNull: false },
      attempts: { type: Sequelize.INTEGER, allowNull: false },
      passed: { type: Sequelize.BOOLEAN, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })

    await queryInterface.addConstraint('tracings', {
      fields: ['userId', 'letter'],
      type: 'unique',
      name: 'tracings_user_letter_unique',
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('tracings')
  },
}