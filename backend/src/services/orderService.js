const { Order, Product, User } = require('../models');
const { AppError } = require('../middlewares/errorHandler');

/**
 * Servicio encargado de validar, crear y consultar pedidos del checkout simulado.
 */
class OrderService {
  constructor(orderModel = Order, productModel = Product, userModel = User) {
    this.Order = orderModel;
    this.Product = productModel;
    this.User = userModel;
  }

  /**
   * Genera un identificador legible y único para el pedido.
   * @returns {string} Código de pedido (ej. SHC-20261202-4821).
   */
  generateOrderNumber() {
    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `SHC-${datePart}-${randomPart}`;
  }

  /**
   * Calcula un tiempo estimado de entrega simulado en minutos.
   * @returns {number} Minutos estimados de entrega.
   */
  calculateEstimatedDeliveryMinutes() {
    return Math.floor(20 + Math.random() * 26); // Entre 20 y 45 min
  }

  /**
   * Crea un pedido a partir de los artículos solicitados y calcula el total en servidor.
   * @param {object} payload - Datos del pedido.
   * @param {Array<{ productId: number|string, quantity: number|string }>} payload.items - Artículos del carrito.
   * @param {number|string} [payload.userId] - ID opcional de usuario registrado.
   * @returns {Promise<object>} Pedido creado.
   * @throws {AppError} Si los datos son inválidos (400) o algún producto/usuario no existe (400/404).
   */
  async createOrder({ items, userId } = {}) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new AppError('El pedido debe incluir al menos un artículo en "items"', 400);
    }

    let resolvedUserId = null;
    if (userId !== undefined && userId !== null && userId !== '') {
      const parsedUserId = Number.parseInt(userId, 10);
      if (!Number.isInteger(parsedUserId) || parsedUserId < 1) {
        throw new AppError('El parámetro "userId" debe ser un entero positivo', 400);
      }

      const user = await this.User.findByPk(parsedUserId);
      if (!user) {
        throw new AppError(`Usuario con id ${parsedUserId} no encontrado`, 404);
      }
      resolvedUserId = user.id;
    }

    const normalizedQuantities = new Map();
    for (const item of items) {
      const productId = Number.parseInt(item?.productId, 10);
      const quantity = Number.parseInt(item?.quantity, 10);

      if (!Number.isInteger(productId) || productId < 1) {
        throw new AppError('Cada artículo debe tener un "productId" entero positivo', 400);
      }
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new AppError('Cada artículo debe tener una "quantity" entera mayor o igual a 1', 400);
      }

      normalizedQuantities.set(productId, (normalizedQuantities.get(productId) || 0) + quantity);
    }

    const productIds = Array.from(normalizedQuantities.keys());
    const products = await this.Product.findAll({
      where: { id: productIds },
    });

    if (products.length !== productIds.length) {
      const foundIds = new Set(products.map((p) => p.id));
      const missingIds = productIds.filter((id) => !foundIds.has(id));
      throw new AppError(`Productos no encontrados: ${missingIds.join(', ')}`, 404);
    }

    const productById = new Map(products.map((p) => [p.id, p]));
    let totalAmount = 0;
    const orderItems = [];

    for (const [productId, quantity] of normalizedQuantities.entries()) {
      const product = productById.get(productId);
      const unitPrice = Number.parseFloat(product.price);
      const lineTotal = Number.parseFloat((unitPrice * quantity).toFixed(2));

      totalAmount = Number.parseFloat((totalAmount + lineTotal).toFixed(2));
      orderItems.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        imageUrl: product.imageUrl,
        quantity,
        unitPrice: unitPrice.toFixed(2),
        lineTotal: lineTotal.toFixed(2),
      });
    }

    const order = await this.Order.create({
      orderNumber: this.generateOrderNumber(),
      userId: resolvedUserId,
      items: orderItems,
      totalAmount: totalAmount.toFixed(2),
      estimatedDeliveryMinutes: this.calculateEstimatedDeliveryMinutes(),
      status: 'CONFIRMED_SIMULATED',
    });

    return order;
  }

  /**
   * Lista todos los pedidos ordenados del más reciente al más antiguo.
   * @returns {Promise<Array<object>>} Lista de pedidos.
   */
  async listOrders() {
    return this.Order.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  /**
   * Obtiene un pedido por su ID.
   * @param {number|string} id - Identificador numérico positivo del pedido.
   * @returns {Promise<object>} Pedido encontrado.
   * @throws {AppError} Si el ID no es válido (400) o el pedido no existe (404).
   */
  async getOrderById(id) {
    const parsedId = Number.parseInt(id, 10);
    if (!Number.isInteger(parsedId) || parsedId < 1) {
      throw new AppError('El "id" del pedido debe ser un entero positivo', 400);
    }

    const order = await this.Order.findByPk(parsedId);
    if (!order) {
      throw new AppError(`Pedido con id ${parsedId} no encontrado`, 404);
    }

    return order;
  }
}

module.exports = new OrderService();
module.exports.OrderService = OrderService;