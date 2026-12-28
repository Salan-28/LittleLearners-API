module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'Progress',
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      moduleId: { type: DataTypes.INTEGER, allowNull: false },
      score: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0, max: 100 } },
    },
    { tableName: 'progress' }
  )
