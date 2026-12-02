const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const app = require('./app');
const { sequelize } = require('./models');

const PORT = Number.parseInt(process.env.PORT, 10) || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Conexión con PostgreSQL establecida.');

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();