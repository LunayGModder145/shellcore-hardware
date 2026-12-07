const productService = require('../services/productService');

/**
 * Controlador HTTP para las peticiones del catálogo de productos.
 */
class ProductController {
  /**
   * @param {object} [service] - Servicio de productos (inyectable para tests).
   */
  constructor(service = productService) {
    this.service = service;
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

  /**
   * Responde con el listado paginado, filtrado y ordenado de productos.
   * @param {import('express').Request} req - Petición Express con `page`, `sortBy`, `order` y `q` en `req.query`.
   * @param {import('express').Response} res - Objeto de respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de manejo de errores.
   * @returns {Promise<void>}
   */
  async list(req, res, next) {
    try {
      const { page, sortBy, order, q } = req.query;
      const result = await this.service.listProducts({ page, sortBy, order, q });
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Responde con el detalle de un producto por ID.
   * @param {import('express').Request} req - Petición Express con `req.params.id`.
   * @param {import('express').Response} res - Objeto de respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de manejo de errores.
   * @returns {Promise<void>}
   */
  async getById(req, res, next) {
    try {
      const product = await this.service.getProductById(req.params.id);
      res.status(200).json({ data: product });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductController();
module.exports.ProductController = ProductController;