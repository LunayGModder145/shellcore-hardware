const { Manufacturer, Product } = require('../models');
const { AppError } = require('../middlewares/errorHandler');

class ManufacturerService {
  constructor(manufacturerModel = Manufacturer, productModel = Product) {
    this.Manufacturer = manufacturerModel;
    this.Product = productModel;
  }

  async listManufacturers() {
    return this.Manufacturer.findAll({
      order: [['name', 'ASC']],
    });
  }

  async getManufacturerById(id) {
    const parsedId = Number.parseInt(id, 10);
    if (!Number.isInteger(parsedId) || parsedId < 1) {
      throw new AppError('El "id" del fabricante debe ser un entero positivo', 400);
    }

    const manufacturer = await this.Manufacturer.findByPk(parsedId, {
      include: [
        {
          model: this.Product,
          as: 'products',
          attributes: ['id', 'name', 'relevance', 'price', 'category', 'imageUrl'],
        },
      ],
    });

    if (!manufacturer) {
      throw new AppError(`Fabricante con id ${parsedId} no encontrado`, 404);
    }

    return manufacturer;
  }
}

module.exports = new ManufacturerService();
module.exports.ManufacturerService = ManufacturerService;