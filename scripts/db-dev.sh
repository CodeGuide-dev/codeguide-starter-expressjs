#!/bin/bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Use environment variables with defaults
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_PASSWORD=${DB_PASSWORD:-postgres}
DB_NAME=${DB_NAME:-codeguide_starter}
CONTAINER_NAME=${CONTAINER_NAME:-express-postgres-dev}

echo "🐳 Starting development PostgreSQL container..."
echo "📊 Database: ${DB_NAME}"
echo "🔗 Host: ${DB_HOST}:${DB_PORT}"
echo "📦 Container: ${CONTAINER_NAME}"

# Stop and remove existing container if it exists
docker stop ${CONTAINER_NAME} 2>/dev/null || true
docker rm ${CONTAINER_NAME} 2>/dev/null || true

# Start new container
docker run --name ${CONTAINER_NAME} \
    -e POSTGRES_PASSWORD=${DB_PASSWORD} \
    -e POSTGRES_DB=${DB_NAME} \
    -p ${DB_PORT}:5432 \
    -d postgres:15-alpine

echo "✅ PostgreSQL container started successfully!"
echo "🔗 Connection: postgresql://postgres:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}"
echo "🛑 Stop with: npm run db:dev:stop"