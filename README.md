# Inventario Express

Aplicación web de inventario (simulada) usada para el caso de estudio de CI/CD.

- **Universidad:** Universidad Técnica de Manabí
- **Materia:** Técnicas de Despliegue
- **Integrantes:** Samuel Vladimir Moscoso Avellán · Víctor Hugo Soplín Ramos

## Tecnologías
Node.js 20 + Express · Jest + Supertest · ESLint · Docker · Jenkins (alternativa: GitLab CI)

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Página principal con estado y productos |
| GET | `/health` | `{"status":"ok","message":"Sistema de inventario activo"}` |
| GET | `/products` | Listado de productos |
| GET | `/products/:id` | Un producto (404 si no existe) |
| GET | `/version` | Versión y número de build desplegado |

## Uso local
```bash
npm install
npm run lint     # análisis estático
npm test         # pruebas automatizadas
npm run build    # genera dist/ y build-info.json
npm start        # http://localhost:3000
```

## Docker
```bash
docker build -t inventario-express:1.0.0 .
docker run -d --name inventario-test -p 8081:3000 inventario-express:1.0.0
curl http://localhost:8081/health
```

## Pipeline (Jenkinsfile)
1. Validación del código → 2. Instalación de dependencias → 3. Lint →
4. Pruebas → 5. Construcción del proyecto → 6. Imagen Docker → 7. Despliegue simulado en pruebas.

Si cualquier etapa falla, el pipeline se detiene y **no** se despliega.

### Levantar Jenkins local (gratis)
```bash
cd jenkins
docker compose up -d --build
docker exec jenkins-local cat /var/jenkins_home/secrets/initialAdminPassword
```
Abrir http://localhost:8080 → instalar plugins sugeridos → *New Item* → *Pipeline* →
*Pipeline script from SCM* → Git → URL del repositorio → Script Path: `Jenkinsfile` → *Build Now*.

## Estructura
```
inventario-express/
├── src/            # app.js, server.js, products.js, public/index.html
├── tests/          # app.test.js
├── scripts/        # build.js
├── jenkins/        # Jenkins local con Docker (docker-compose)
├── Dockerfile
├── Jenkinsfile
├── .gitlab-ci.yml  # alternativa
└── README.md
```
