const request = require('supertest');
const app = require('../src/app');

describe('Inventario Express API', () => {
  test('GET /health responde que el sistema está activo', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      status: 'ok',
      message: 'Sistema de inventario activo'
    });
  });

  test('GET /products devuelve el listado de productos', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toEqual({ id: 1, name: 'Arroz', stock: 25 });
    expect(res.body[1]).toEqual({ id: 2, name: 'Aceite', stock: 10 });
  });

  test('cada producto tiene id, name y stock válidos', async () => {
    const res = await request(app).get('/products');
    res.body.forEach((p) => {
      expect(typeof p.id).toBe('number');
      expect(typeof p.name).toBe('string');
      expect(p.stock).toBeGreaterThanOrEqual(0);
    });
  });

  test('GET /products/:id devuelve un producto existente', async () => {
    const res = await request(app).get('/products/2');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Aceite');
  });

  test('GET /products/:id devuelve 404 si no existe', async () => {
    const res = await request(app).get('/products/999');
    expect(res.statusCode).toBe(404);
  });

  test('GET / sirve la página principal', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Inventario Express');
  });
});
