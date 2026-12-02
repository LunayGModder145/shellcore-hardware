const orderService = require('../services/orderService');

/**
 * Controlador HTTP para las operaciones de pedidos y checkout simulado.
 */
class OrderController {
  constructor(service = orderService) {
    this.service = service;
    this.create = this.create.bind(this);
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

  /**
   * Crea un nuevo pedido simulado.
   * @param {import('express').Request} req - Petición con `items` y opcionalmente `userId` en `req.body`.
   * @param {import('express').Response} res - Respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de errores.
   * @returns {Promise<void>}
   */
  async create(req, res, next) {
    try {
      const order = await this.service.createOrder(req.body);
      res.status(201).json({ data: order });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Lista los pedidos existentes.
   * @param {import('express').Request} req - Petición Express.
   * @param {import('express').Response} res - Respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de errores.
   * @returns {Promise<void>}
   */
  async list(req, res, next) {
    try {
      const orders = await this.service.listOrders();
      res.status(200).json({ data: orders });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtiene un pedido por su ID.
   * @param {import('express').Request} req - Petición con `req.params.id`.
   * @param {import('express').Response} res - Respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de errores.
   * @returns {Promise<void>}
   */
  async getById(req, res, next) {
    try {
      const order = await this.service.getOrderById(req.params.id);
      res.status(200).json({ data: order });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
module.exports.OrderController = OrderController;