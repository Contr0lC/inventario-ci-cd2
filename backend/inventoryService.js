const productos = [];
let ultimoId = 0;

function crearProducto(data) {
    if (!data.sku || !data.nombre) {
        throw new Error('SKU y nombre son obligatorios');
    }

    const nuevo = {
        id: ++ultimoId,
        sku: String(data.sku),
        nombre: String(data.nombre),
        stock: Number(data.stock ?? 0)
    };

    productos.push(nuevo);
    return nuevo;
}

function listarProductos() {
    return [...productos];
}

module.exports = {
    crearProducto,
    listarProductos
};
