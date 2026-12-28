module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'Module',
    {
      title: { type: DataTypes.STRING, allowNull: false },
      slug: { type: DataTypes.STRING, allowNull: false, unique: true },
      description: DataTypes.STRING,
    },
    { tableName: 'modules' }
  )
