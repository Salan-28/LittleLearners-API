module.exports = (sequelize, DataTypes) => {
  const text = (extra) => ({
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
    ...extra,
  })

  return sequelize.define(
    'User',
    {
      username: text({ unique: true }),
      password: text(),
      firstName: text(),
      lastName: text(),
      age: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 2, max: 8 } },
      className: text({ validate: { isIn: [['Nursery', 'LKG', 'UKG', 'Kindergarten']] } }),
      fatherName: text(),
      motherName: text(),
      fatherPhone: text(),
      motherPhone: text(),
    },
    {
      tableName: 'users',
      defaultScope: { attributes: { exclude: ['password'] } },
      scopes: { withPassword: {} },
    }
  )
}