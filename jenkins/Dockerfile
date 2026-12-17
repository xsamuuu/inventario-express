# Jenkins local con Node.js 20 y Docker CLI para ejecutar el pipeline
FROM jenkins/jenkins:lts-jdk17

USER root
RUN apt-get update && \
    apt-get install -y curl ca-certificates gnupg && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs docker.io && \
    rm -rf /var/lib/apt/lists/*
USER jenkins
