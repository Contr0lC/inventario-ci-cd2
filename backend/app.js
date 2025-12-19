const express = require('express');
const cors = require('cors');
const { crearProducto, listarProductos } = require('./inventoryService');

const app = express();

app.use(cors());
app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
    res.send('API Inventario funcionando');
});

// Listar productos
app.get('/api/productos', (req, res) => {
    const productos = listarProductos();
    res.json({ data: productos });
});

// Crear producto
app.post('/api/productos', (req, res) => {
    try {
        const nuevo = crearProducto(req.body);
        res.status(201).json({ data: nuevo });
    } catch (error) {
        res.status(400).json({
            error: 'VALIDATION_ERROR',
            message: error.message
        });
    }
});

module.exports = app;
