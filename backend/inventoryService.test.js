const sequelize = require('./config/database');
const inventoryService = require('./inventoryService');

beforeAll(async () => {
    await sequelize.sync({ force: true });
});

describe('InventoryService con BD', () => {
    test('crear producto', async () => {
        const producto = await inventoryService.crearProducto({
            sku: 'ABC123',
            nombre: 'Teclado',
            stock: 10
        });

        expect(producto.sku).toBe('ABC123');
    });

    test('listar productos', async () => {
        const productos = await inventoryService.listarProductos();
        expect(productos.length).toBeGreaterThan(0);
    });
});
