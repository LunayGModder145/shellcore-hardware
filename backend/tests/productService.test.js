const { ProductService } = require('../src/services/productService');

describe('ProductService - Tests unitarios', () => {
  // Crea un mock sencillo del modelo Product antes de cada test
  const createMockProductModel = () => ({
    findAndCountAll: jest.fn(),
    findByPk: jest.fn(),
  });

  test('lista productos paginados de 10 en 10 y calcula el total de páginas', async () => {
    const mockProduct = createMockProductModel();
    mockProduct.findAndCountAll.mockResolvedValue({
      count: 25,
      rows: [{ id: 1, name: 'NVIDIA GeForce RTX 5090' }],
    });

    const service = new ProductService(mockProduct, {});
    const result = await service.listProducts({
      page: '2',
      sortBy: 'price',
      order: 'asc',
      q: 'RTX',
    });

    // Página 2 con 10 por página => offset debe ser 10
    expect(mockProduct.findAndCountAll).toHaveBeenCalledWith(
      expect.objectContaining({
        limit: 10,
        offset: 10,
        order: [
          ['price', 'ASC'],
          ['id', 'ASC'],
        ],
      })
    );
    expect(result.pagination).toEqual({
      page: 2,
      pageSize: 10,
      totalItems: 25,
      totalPages: 3,
      hasPrevPage: true,
      hasNextPage: true,
    });
    expect(result.query).toBe('RTX');
  });

  test('lanza error 400 si page, sortBy u order son inválidos', async () => {
    const service = new ProductService(createMockProductModel(), {});

    await expect(service.listProducts({ page: 0 })).rejects.toMatchObject({
      statusCode: 400,
    });
    await expect(service.listProducts({ sortBy: 'hackerField' })).rejects.toMatchObject({
      statusCode: 400,
    });
    await expect(service.listProducts({ order: 'RANDOM' })).rejects.toMatchObject({
      statusCode: 400,
    });
  });

  test('obtiene un producto válido por ID y lanza 404 si no existe', async () => {
    const mockProduct = createMockProductModel();
    mockProduct.findByPk
      .mockResolvedValueOnce({ id: 5, name: 'Rode NT1' })
      .mockResolvedValueOnce(null);

    const service = new ProductService(mockProduct, {});

    const found = await service.getProductById('5');
    expect(found).toEqual({ id: 5, name: 'Rode NT1' });

    await expect(service.getProductById(999)).rejects.toMatchObject({
      statusCode: 404,
    });
    await expect(service.getProductById('abc')).rejects.toMatchObject({
      statusCode: 400,
    });
  });
});