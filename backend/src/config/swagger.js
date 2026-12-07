const path = require('path');
const swaggerJsdoc = require ('swagger-jsdoc');

// Configuración OpenAPI y esquemas reutilizables para documentar los endpoints desde routes/*.js
const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Shellcore Hardware API',
      version: '1.0.0',
      description:
        'API REST para el catálogo de hardware, fabricantes y flujo de pedidos de Shellcore Hardware.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo local',
      },
    ],
    components: {
      schemas: {
        Manufacturer: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'NVIDIA' },
            cif: { type: 'string', example: 'A28459102' },
            address: {
              type: 'string',
              example: 'Calle de Rosario Pino 14, 28020 Madrid, España',
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        Product: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: {
              type: 'string',
              example: 'NVIDIA GeForce RTX 5090 Founders Edition 32GB',
            },
            relevance: { type: 'integer', example: 99 },
            price: { type: 'string', example: '2349.00' },
            category: { type: 'string', example: 'GPU' },
            description: {
              type: 'string',
              example:
                'Tarjeta gráfica de referencia para renderizado 3D, entrenamiento local de modelos y gaming 4K.',
            },
            specs: {
              type: 'object',
              example: { vram: '32 GB GDDR7', bus: '512-bit', tdp: '575W' },
            },
            imageUrl: {
              type: 'string',
              example: 'https://placehold.co/600x400?text=RTX+5090',
            },
            manufacturerId: { type: 'integer', example: 1 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Fabricante con id 999 no encontrado' },
          },
        },
      },
    },
  },
  apis: [path.resolve(__dirname, '../routes/*.js')],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;