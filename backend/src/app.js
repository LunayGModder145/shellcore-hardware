const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const productRoutes = require('./routes/productRoutes');
const manufacturerRoutes = require('./routes/manufacturerRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

// Instancia de Express con middlewares base y rutas de la API
const app = express();

app.use(cors());
app.use(express.json());

// Endpoint para comprobar si el servicio está vivo
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Documentación interactiva en Swagger UI y especificación OpenAPI en JSON
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api/docs.json', (req, res) => {
  res.status(200).json(swaggerSpec);
});

// Rutas principales del dominio
app.use('/api/products', productRoutes);
app.use('/api/manufacturers', manufacturerRoutes);
app.use('/api/orders', orderRoutes);

// Captura rutas inexistentes y centraliza el manejo de errores al final
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;