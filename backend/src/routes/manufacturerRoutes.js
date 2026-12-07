const { Router } = require('express');
const manufacturerController = require('../controllers/manufacturerController');

const router = Router();

// Rutas de consulta de fabricantes (documentadas para Swagger en /api/docs)

/**
 * @openapi
 * /api/manufacturers:
 *   get:
 *     summary: Listar fabricantes ordenados alfabéticamente
 *     tags:
 *       - Manufacturers
 *     responses:
 *       200:
 *         description: Lista de fabricantes
 */
router.get('/', manufacturerController.list);

/**
 * @openapi
 * /api/manufacturers/{id}:
 *   get:
 *     summary: Obtener un fabricante por ID junto con sus productos
 *     tags:
 *       - Manufacturers
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       200:
 *         description: Detalle del fabricante y sus productos
 *       400:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Fabricante no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', manufacturerController.getById);

module.exports = router;