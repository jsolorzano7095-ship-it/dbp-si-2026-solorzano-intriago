
const express = require('express');
const app = express();
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());

// Publica los archivos de la carpeta public
app.use(express.static('public'));

// Base de datos temporal
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];

let siguienteId = 4;

// LISTAR TODOS LOS PRODUCTOS
app.get('/productos', (req, res) => {
    res.json(productos);
});

// OBTENER UN PRODUCTO POR SU ID
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404)
        .json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
});

// CREAR UN PRODUCTO
app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body;

    if (!nombre || !categoria || precio === undefined) {
        return res.status(400).json({
            error: 'Nombre, precio y categoria son obligatorios'
        });
    }

    const precioNumero = Number(precio);

    if (precio === null || precio === '' ||
        !Number.isFinite(precioNumero) || precioNumero < 0) {
        return res.status(400).json({
            error: 'El precio debe ser un número válido y no negativo'
        });
    }

    const nuevo = {
        id: siguienteId++,
        nombre,
        precio: precioNumero,
        categoria
    };

    productos.push(nuevo);

    res.status(201).json(nuevo);
});

// ACTUALIZAR UN PRODUCTO
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404)
        .json({ error: 'Producto no encontrado' });
    }

    const { nombre, precio, categoria } = req.body;

    if (precio !== undefined) {
        const precioNumero = Number(precio);

        if (precio === null || precio === '' ||
            !Number.isFinite(precioNumero) || precioNumero < 0) {
            return res.status(400).json({
                error: 'El precio debe ser un número válido y no negativo'
            });
        }

        producto.precio = precioNumero;
    }

    if (nombre !== undefined) {
        producto.nombre = nombre;
    }

    if (categoria !== undefined) {
        producto.categoria = categoria;
    }

    res.json(producto);
});

// ELIMINAR UN PRODUCTO
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);

    if (!existe) {
        return res.status(404)
        .json({ error: 'Producto no encontrado' });
    }

    productos = productos.filter(p => p.id !== id);

    res.json({ mensaje: 'Producto eliminado' });
});

// BUSCAR PRODUCTOS POR NOMBRE
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (!nombre) {
        return res.status(400).json({
            error: 'Debe proporcionar un nombre para buscar'
        });
    }

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultado);
});

// INICIAR SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
