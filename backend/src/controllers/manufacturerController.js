const manufacturerService = require('../services/manufacturerService');

class ManufacturerController {
  constructor(service = manufacturerService) {
    this.service = service;
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

  async list(req, res, next) {
    try {
      const manufacturers = await this.service.listManufacturers();
      res.status(200).json({ data: manufacturers });
    } catch (error) {
      next(error);
    }
  }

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