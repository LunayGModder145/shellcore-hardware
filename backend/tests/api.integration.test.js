const request = require('supertest');
const app = require('../src/app');
const productService = require('../src/services/productService');
const manufacturerService = require('../src/services/manufacturerService');
const orderService = require('../src/services/orderService');
const { AppError } = require('../src/middlewares/errorHandler');

describe('API REST Shellcore - Tests de endpoints (Supertest)', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('GET /api/health responde 200 ok', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/products devuelve el listado paginado desde productService', async () => {
    jest.spyOn(productService, 'listProducts').mockResolvedValue({
      data: [{ id: 1, name: 'Lenovo Legion Pro 7i' }],
      pagination: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/products?q=Lenovo');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].name).toBe('Lenovo Legion Pro 7i');
  });

  test('GET /api/manufacturers/:id devuelve 404 cuando el fabricante no existe', async () => {
    jest
      .spyOn(manufacturerService, 'getManufacturerById')
      .mockRejectedValue(new AppError('Fabricante con id 999 no encontrado', 404));

    const res = await request(app).get('/api/manufacturers/999');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Fabricante con id 999 no encontrado' });
  });

  test('POST /api/orders crea un pedido y responde 201', async () => {
    jest.spyOn(orderService, 'createOrder').mockResolvedValue({
      id: 12,
      orderNumber: 'SHC-20261207-1234',
      totalAmount: '399.00',
      status: 'CONFIRMED_SIMULATED',
    });

    const res = await request(app)
      .post('/api/orders')
      .send({
        customerName: 'Leonardo Delgado',
        customerEmail: 'leo@ejemplo.com',
        items: [{ productId: 3, quantity: 1 }],
      });

    expect(res.status).toBe(201);
    expect(res.body.data.orderNumber).toBe('SHC-20261207-1234');
  });

  test('Ruta inexistente devuelve 404 controlado por notFoundHandler', async () => {
    const res = await request(app).get('/api/ruta-inventada');

    expect(res.status).toBe(404);
    expect(res.body.error).toMatch(/Ruta no encontrada/);
  });
});