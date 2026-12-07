const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const app = require('./app');
const { sequelize } = require('./models');

const PORT = Number.parseInt(process.env.PORT, 10) || 3000;

/**
 * Verifica la conexión con PostgreSQL y levanta el servidor HTTP.
 * @returns {Promise<void>}
 */
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Conexión con PostgreSQL establecida.');

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    // Si falla la conexión inicial a la BD, no dejamos el proceso a medias
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();