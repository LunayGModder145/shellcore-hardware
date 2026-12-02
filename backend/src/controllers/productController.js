const productService = require('../services/productService');

class ProductController {
  constructor(service = productService) {
    this.service = service;
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

  async list(req, res, next) {
    try {
      const { page, sortBy, order, q } = req.query;
      const result = await this.service.listProducts({ page, sortBy, order, q });
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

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