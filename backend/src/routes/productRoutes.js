const { Router } = require('express');
const productController = require('../controllers/productController');

const router = Router();

// Rutas del catálogo de productos (paginación, filtros, ordenación y detalle)

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Listar productos paginados, filtrados y ordenados
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Número de página (10 elementos por página)
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Búsqueda por nombre de producto o fabricante
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [name, relevance, price]
 *         description: Campo por el que ordenar
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *         description: Dirección de ordenación
 *     responses:
 *       200:
 *         description: Listado paginado de productos
 *       400:
 *         description: Parámetros de consulta inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', productController.list);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     summary: Obtener el detalle de un producto por ID
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       200:
 *         description: Detalle del producto con su fabricante asociado
 *       400:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Producto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', productController.getById);

module.exports = router;