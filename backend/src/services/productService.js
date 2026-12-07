const { Op } = require('sequelize');
const { Product, Manufacturer} = require('../models');
const { AppError } = require('../middlewares/errorHandler')

const PAGE_SIZE = 10
const ALLOWED_SORT_FIELDS = {
    name: 'name',
    relevance: 'relevance',
    price: 'price',
  };

/**
 * Servicio encargado de la lógica de negocio, filtrado, paginación y consulta de productos.
 */
class ProductService {
  /**
   * @param {object} [productModel] - Modelo Sequelize de productos.
   * @param {object} [manufacturerModel] - Modelo Sequelize de fabricantes.
   */
  constructor(productModel = Product, manufacturerModel = Manufacturer) {
    this.Product = productModel
    this.Manufacturer = manufacturerModel
  }

  /**
   * Lista productos de forma paginada (10 por página) con búsqueda y ordenación.
   * @param {object} [options={}] - Opciones de consulta.
   * @param {number|string} [options.page=1] - Número de página (>= 1).
   * @param {'name'|'relevance'|'price'} [options.sortBy='relevance'] - Campo por el cual ordenar.
   * @param {'ASC'|'DESC'} [options.order='DESC'] - Dirección de ordenación.
   * @param {string} [options.q=''] - Término de búsqueda por nombre de producto o fabricante.
   * @returns {Promise<object>} Objeto con `data`, `pagination`, `sort` y `query`.
   * @throws {AppError} Si `page`, `sortBy` u `order` tienen valores inválidos (400).
   */
  async listProducts({ page = 1, sortBy = 'relevance', order = 'DESC', q = '', } = {}) {
    const parsedPage = Number.parseInt(page, 10);
    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
      throw new AppError('El parámetro "page" debe ser un entero mayor o igual a 1', 400);
    }

    const sortColumn = ALLOWED_SORT_FIELDS[sortBy];
    if (!sortColumn) {
      throw new AppError(
        `Campo de ordenación no válido. Usa uno de: ${Object.keys(ALLOWED_SORT_FIELDS).join(', ')}`,
        400
      );
    }

    const normalizedOrder = String(order).toUpperCase();
    if (!['ASC', 'DESC'].includes(normalizedOrder)) {
      throw new AppError('El parámetro "order" debe ser "ASC" o "DESC"', 400);
    }

    const trimmedQuery = String(q || '').trim();
    const where = {};

    // Busca coincidencias insensibles a mayúsculas en nombre del producto o fabricante
    if (trimmedQuery) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${trimmedQuery}%` } },
        { '$manufacturer.name$': { [Op.iLike]: `%${trimmedQuery}%` } },
      ];
    }

    const offset = (parsedPage - 1) * PAGE_SIZE;

    const { count, rows } = await this.Product.findAndCountAll({
      where,
      include: [
        {
          model: this.Manufacturer,
          as: 'manufacturer',
          attributes: ['id', 'name', 'cif', 'address'],
          required: false,
        },
      ],
      order: [
        [sortColumn, normalizedOrder],
        ['id', 'ASC'],
      ],
      limit: PAGE_SIZE,
      offset,
      distinct: true,
    });

    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

    return {
      data: rows,
      pagination: {
        page: parsedPage,
        pageSize: PAGE_SIZE,
        totalItems: count,
        totalPages,
        hasPrevPage: parsedPage > 1,
        hasNextPage: parsedPage < totalPages,
      },
      sort: {
        sortBy,
        order: normalizedOrder,
      },
      query: trimmedQuery,
    };
  }

  /**
   * Obtiene el detalle completo de un producto por su ID junto con su fabricante.
   * @param {number|string} id - Identificador numérico positivo del producto.
   * @returns {Promise<object>} Instancia del producto con datos del fabricante.
   * @throws {AppError} Si el ID no es válido (400) o el producto no existe (404).
   */
  async getProductById(id) {
    const parsedId = Number.parseInt(id, 10);
    if (!Number.isInteger(parsedId) || parsedId < 1) {
      throw new AppError('El "id" del producto debe ser un entero positivo', 400);
    }

    const product = await this.Product.findByPk(parsedId, {
      include: [
        {
          model: this.Manufacturer,
          as: 'manufacturer',
          attributes: ['id', 'name', 'cif', 'address'],
        },
      ],
    });

    if (!product) {
      throw new AppError(`Producto con id ${parsedId} no encontrado`, 404);
    }

    return product;
  }
}

module.exports = new ProductService();
module.exports.ProductService = ProductService;