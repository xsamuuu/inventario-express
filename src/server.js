const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Inventario Express escuchando en http://localhost:${PORT}`);
});
