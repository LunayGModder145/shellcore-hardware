const { Router } = require('express');
const orderController = require('../controllers/orderController');

const router = Router();

// Rutas de pedidos y checkout simulado

/**
 * @openapi
 * /api/orders:
 *   get:
 *     summary: Listar pedidos registrados
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: Lista de pedidos
 *   post:
 *     summary: Crear un pedido simulado a partir de los artículos del carrito
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 1
 *                 description: ID opcional de usuario registrado si no se envían datos de cliente
 *               customerName:
 *                 type: string
 *                 example: Leonardo Delgado
 *                 description: Nombre del cliente cuando se crea el pedido desde el checkout web
 *               customerEmail:
 *                 type: string
 *                 format: email
 *                 example: leo@ejemplo.com
 *                 description: Correo del cliente cuando se crea el pedido desde el checkout web
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - productId
 *                     - quantity
 *                   properties:
 *                     productId:
 *                       type: integer
 *                       example: 1
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *     responses:
 *       201:
 *         description: Pedido creado correctamente
 *       400:
 *         description: Datos de entrada inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Producto o usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', orderController.list);
router.post('/', orderController.create);

/**
 * @openapi
 * /api/orders/{id}:
 *   get:
 *     summary: Obtener el detalle de un pedido por ID
 *     tags:
 *       - Orders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       200:
 *         description: Detalle del pedido
 *       400:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Pedido no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', orderController.getById);

module.exports = router;