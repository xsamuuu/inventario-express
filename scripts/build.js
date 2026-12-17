// "Construcción" del proyecto: copia los archivos necesarios a dist/
// y genera un archivo build-info.json como evidencia de la versión construida.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'src'), path.join(dist, 'src'), { recursive: true });
fs.copyFileSync(path.join(root, 'package.json'), path.join(dist, 'package.json'));

const pkg = require(path.join(root, 'package.json'));
const info = {
  app: pkg.name,
  version: pkg.version,
  build: process.env.BUILD_NUMBER || 'local',
  commit: process.env.GIT_COMMIT || 'sin-commit',
  date: new Date().toISOString()
};
fs.writeFileSync(path.join(dist, 'build-info.json'), JSON.stringify(info, null, 2));

console.log('Build generado en dist/');
console.log(info);
