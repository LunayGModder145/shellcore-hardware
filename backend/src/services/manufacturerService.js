const { Manufacturer, Product } = require('../models');
const { AppError } = require('../middlewares/errorHandler');

/**
 * Este servicio se encarga de la lógica de negocio y consultas de fabricantes.
 */
class ManufacturerService {
  /**
   * @param {object} [manufacturerModel] - Modelo Sequelize de fabricantes.
   * @param {object} [productModel] - Modelo Sequelize de productos.
   */
  constructor(manufacturerModel = Manufacturer, productModel = Product) {
    this.Manufacturer = manufacturerModel;
    this.Product = productModel;
  }

  /**
   * Obtiene todos los fabricantes ordenados alfabéticamente por nombre.
   * @returns {Promise<Array<object>>} Listado de fabricantes.
   */
  async listManufacturers() {
    return this.Manufacturer.findAll({
      order: [['name', 'ASC']],
    });
  }

  /**
   * Busca un fabricante por su ID e incluye un resumen de sus productos asociados.
   * @param {number|string} id - Identificador numérico positivo del fabricante.
   * @returns {Promise<object>} Instancia del fabricante con sus productos.
   * @throws {AppError} Si el ID no es un entero positivo (400) o el fabricante no existe (404).
   */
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