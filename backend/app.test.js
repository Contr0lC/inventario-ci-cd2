const request = require('supertest');
const app = require('./app');

describe('API Inventario', () => {
    test('GET /api/productos responde 200', async () => {
        const res = await request(app).get('/api/productos');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('data');
    });

    test('POST /api/productos crea producto', async () => {
        const res = await request(app)
            .post('/api/productos')
            .send({
                sku: 'XYZ999',
                nombre: 'Mouse',
                stock: 5
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.nombre).toBe('Mouse');
    });
});
