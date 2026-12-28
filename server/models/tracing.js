module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'Tracing',
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      letter: { type: DataTypes.STRING(1), allowNull: false },
      bestAccuracy: { type: DataTypes.INTEGER, allowNull: false },
      attempts: { type: DataTypes.INTEGER, allowNull: false },
      passed: { type: DataTypes.BOOLEAN, allowNull: false },
    },
    { tableName: 'tracings' }
  )
  