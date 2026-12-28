'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('number_tracings', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      number: { type: Sequelize.INTEGER, allowNull: false },
      bestAccuracy: { type: Sequelize.INTEGER, allowNull: false },
      attempts: { type: Sequelize.INTEGER, allowNull: false },
      passed: { type: Sequelize.BOOLEAN, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })

    await queryInterface.addConstraint('number_tracings', {
      fields: ['userId', 'number'],
      type: 'unique',
      name: 'number_tracings_user_number_unique',
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('number_tracings')
  },
}