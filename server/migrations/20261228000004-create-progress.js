'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    const text = { type: Sequelize.STRING, allowNull: false }
    const number = { type: Sequelize.INTEGER, allowNull: false }

    await queryInterface.createTable('progress', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { ...number, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      moduleId: { ...number, references: { model: 'modules', key: 'id' }, onDelete: 'CASCADE' },
      score: number,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    })

    await queryInterface.addConstraint('progress', {
      fields: ['userId', 'moduleId'],
      type: 'unique',
      name: 'progress_user_module_unique',
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('progress')
  },
}
