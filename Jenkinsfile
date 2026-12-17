pipeline {
    agent any

    environment {
        APP_NAME    = 'inventario-express'
        APP_VERSION = '1.0.0'
        IMAGE_TAG   = "${APP_NAME}:${APP_VERSION}-${BUILD_NUMBER}"
        TEST_PORT   = '8081'
    }

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('1. Validación del código') {
            steps {
                echo 'Verificando estructura del repositorio y sintaxis...'
                sh 'test -f package.json && test -f Dockerfile && test -d src && test -d tests'
                sh 'node --version && npm --version'
                sh 'node --check src/app.js && node --check src/server.js'
            }
        }

        stage('2. Instalación de dependencias') {
            steps {
                sh 'npm ci'
            }
        }

        stage('3. Análisis estático (lint)') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('4. Ejecución de pruebas') {
            steps {
                sh 'npm test'
            }
        }

        stage('5. Construcción del proyecto') {
            steps {
                sh 'npm run build'
                archiveArtifacts artifacts: 'dist/build-info.json', fingerprint: true
            }
        }

        stage('6. Construcción de imagen Docker') {
            steps {
                sh "docker build --build-arg APP_VERSION=${APP_VERSION} --build-arg BUILD_NUMBER=${BUILD_NUMBER} -t ${IMAGE_TAG} -t ${APP_NAME}:latest ."
                sh "docker images ${APP_NAME}"
            }
        }

        stage('7. Despliegue simulado (ambiente de pruebas)') {
            steps {
                echo "Desplegando ${IMAGE_TAG} en el ambiente de PRUEBAS..."
                sh "docker rm -f ${APP_NAME}-test || true"
                sh "docker run -d --name ${APP_NAME}-test -p ${TEST_PORT}:3000 ${IMAGE_TAG}"
                sh 'sleep 5'
                // Prueba de humo desde dentro del contenedor
                sh "docker exec ${APP_NAME}-test wget -qO- http://localhost:3000/health"
                sh "docker exec ${APP_NAME}-test wget -qO- http://localhost:3000/version"
                echo "Despliegue simulado completado: ${IMAGE_TAG} disponible en http://localhost:${TEST_PORT}"
            }
        }
    }

    post {
        success {
            echo "PIPELINE EXITOSO - Versión ${APP_VERSION} build #${BUILD_NUMBER} desplegada en pruebas."
        }
        failure {
            echo 'PIPELINE FALLIDO - No se despliega. Revisar la etapa que falló en la consola.'
        }
        always {
            echo "Fin de la ejecución del pipeline ${APP_NAME} #${BUILD_NUMBER}"
        }
    }
}
