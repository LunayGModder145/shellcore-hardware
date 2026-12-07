const { OrderService } = require('../src/services/orderService');

describe('OrderService - Tests unitarios', () => {
  // Prepara modelos simulados de Order, Product y User
  const createMocks = () => ({
    Order: {
      create: jest.fn(async (data) => ({ id: 101, ...data })),
      findAll: jest.fn(),
      findByPk: jest.fn(),
    },
    Product: {
      findAll: jest.fn(),
    },
    User: {
      findByPk: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(async (data) => ({ id: 7, ...data })),
    },
  });

  test('crea un pedido calculando el total en servidor y agrupando productos repetidos', async () => {
    const { Order, Product, User } = createMocks();
    User.findOne.mockResolvedValue(null); // Cliente nuevo
    Product.findAll.mockResolvedValue([
      { id: 1, name: 'RTX 5090', category: 'GPU', imageUrl: '/rtx.jpg', price: '2000.00' },
      { id: 2, name: 'Rode NT1', category: 'Audio', imageUrl: '/nt1.jpg', price: '250.50' },
    ]);

    const service = new OrderService(Order, Product, User);

    const created = await service.createOrder({
      customerName: 'Leonardo Delgado',
      customerEmail: 'leo@ejemplo.com',
      // El producto 1 viene dos veces (1 + 2 = 3 unidades)
      items: [
        { productId: 1, quantity: 1 },
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 1 },
      ],
    });

    // Verifica que creó el usuario y calculó 3 * 2000 + 1 * 250.50 = 6250.50
    expect(User.create).toHaveBeenCalledTimes(1);
    expect(created.totalAmount).toBe('6250.50');
    expect(created.orderNumber).toMatch(/^SHC-\d{8}-\d{4}$/);
    expect(created.items).toHaveLength(2);
    expect(created.items[0].quantity).toBe(3);
  });

  test('rechaza pedidos con carrito vacío, email inválido o producto inexistente', async () => {
    const { Order, Product, User } = createMocks();
    const service = new OrderService(Order, Product, User);

    // Carrito vacío -> 400
    await expect(
      service.createOrder({
        customerName: 'Leonardo Delgado',
        customerEmail: 'leo@ejemplo.com',
        items: [],
      })
    ).rejects.toMatchObject({ statusCode: 400 });

    // Email con formato incorrecto -> 400
    await expect(
      service.createOrder({
        customerName: 'Leonardo Delgado',
        customerEmail: 'correo-invalido',
        items: [{ productId: 1, quantity: 1 }],
      })
    ).rejects.toMatchObject({ statusCode: 400 });

    // Producto que no existe en BD -> 404 (incluimos update en el mock de instancia Sequelize)
    User.findOne.mockResolvedValue({
      id: 7,
      fullName: 'Leonardo Delgado',
      shippingAddress: 'Madrid',
      update: jest.fn(),
    });
    Product.findAll.mockResolvedValue([]);
    await expect(
      service.createOrder({
        customerName: 'Leonardo Delgado',
        customerEmail: 'leo@ejemplo.com',
        items: [{ productId: 9999, quantity: 1 }],
      })
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});