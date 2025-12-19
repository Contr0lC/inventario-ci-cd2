const API_URL = 'http://localhost:3001/api/productos';

export async function obtenerProductos() {
    const response = await fetch(API_URL);
    return response.json();
}

export async function crearProducto(producto) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(producto)
    });
    return response.json();
}
