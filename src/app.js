const express = require('express');
const path = require('path');
const products = require('./products');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Verifica que el sistema está activo
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Sistema de inventario activo'
  });
});

// Lista básica de productos
app.get('/products', (req, res) => {
  res.status(200).json(products);
});

// Consulta de un producto por id
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  return res.status(200).json(product);
});

// Versión desplegada (evidencia de qué versión está en el ambiente)
app.get('/version', (req, res) => {
  res.status(200).json({
    app: 'Inventario Express',
    version: process.env.APP_VERSION || 'dev',
    build: process.env.BUILD_NUMBER || 'local'
  });
});

module.exports = app;
