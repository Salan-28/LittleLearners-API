module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'NumberTracing',
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      number: { type: DataTypes.INTEGER, allowNull: false },
      bestAccuracy: { type: DataTypes.INTEGER, allowNull: false },
      attempts: { type: DataTypes.INTEGER, allowNull: false },
      passed: { type: DataTypes.BOOLEAN, allowNull: false },
    },
    { tableName: 'number_tracings' }
  )