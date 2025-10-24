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
DB_USER=${DB_USER:-postgres}
CONTAINER_NAME=${CONTAINER_NAME:-express-postgres-dev}

echo "📊 PostgreSQL Development Database Information"
echo "=========================================="
echo "🔗 Host: ${DB_HOST}"
echo "🔌 Port: ${DB_PORT}"
echo "🗄️  Database: ${DB_NAME}"
echo "👤 User: ${DB_USER}"
echo "📦 Container: ${CONTAINER_NAME}"
echo ""
echo "🔗 Connection URL:"
echo "postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}"
echo ""
echo "🚀 Available commands:"
echo "  npm run db:dev      - Start development container"
echo "  npm run db:dev:stop - Stop development container"
echo "  npm run db:info     - Show this information"
echo "  npm run db:studio   - Open Drizzle Studio"