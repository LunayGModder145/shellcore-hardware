const manufacturerService = require('../services/manufacturerService');

/**
 * Controlador HTTP para las peticiones relacionadas con fabricantes.
 */

class ManufacturerController {
  constructor(service = manufacturerService) {
    this.service = service;
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

/**
   * Responde con la lista completa de fabricantes.
   * @param {import('express').Request} req - Objeto de petición Express.
   * @param {import('express').Response} res - Objeto de respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de manejo de errores.
   * @returns {Promise<void>}
*/

  async list(req, res, next) {
    try {
      const manufacturers = await this.service.listManufacturers();
      res.status(200).json({ data: manufacturers });
    } catch (error) {
      next(error);
    }
  }

/**
   * Responde con el detalle de un fabricante por ID y sus productos.
   * @param {import('express').Request} req - Objeto de petición Express con `req.params.id`.
   * @param {import('express').Response} res - Objeto de respuesta Express.
   * @param {import('express').NextFunction} next - Middleware de manejo de errores.
   * @returns {Promise<void>}
*/

  async getById(req, res, next) {
    try {
      const manufacturer = await this.service.getManufacturerById(req.params.id);
      res.status(200).json({ data: manufacturer });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ManufacturerController();
module.exports.ManufacturerController = ManufacturerController;