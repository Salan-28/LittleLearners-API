const app = require('./app')
const { sequelize } = require('./server/models')

const PORT = process.env.PORT || 3000

async function start() {
  try {
    await sequelize.authenticate()
    console.log('Database connected')
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
  } catch (error) {
    console.error('Could not connect to the database:', error.message)
    process.exit(1)
  }
}

start()
