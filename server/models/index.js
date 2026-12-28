const { Sequelize, DataTypes } = require('sequelize')
const config = require('../config/config')[process.env.NODE_ENV || 'development']

const sequelize = new Sequelize(config.database, config.username, config.password, config)

const User = require('./user')(sequelize, DataTypes)
const Admin = require('./admin')(sequelize, DataTypes)
const Module = require('./module')(sequelize, DataTypes)
const Progress = require('./progress')(sequelize, DataTypes)
const Tracing = require('./tracing')(sequelize, DataTypes)
const NumberTracing = require('./numberTracing')(sequelize, DataTypes)

User.hasMany(NumberTracing, { foreignKey: 'userId' })
User.hasMany(Tracing, { foreignKey: 'userId' })
User.hasMany(Progress, { foreignKey: 'userId', as: 'progress' })
Progress.belongsTo(User, { foreignKey: 'userId' })
Module.hasMany(Progress, { foreignKey: 'moduleId' })
Progress.belongsTo(Module, { foreignKey: 'moduleId', as: 'module' })

module.exports = { sequelize, User, Admin, Module, Progress, Tracing, NumberTracing }