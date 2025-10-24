#!/bin/bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Use environment variables with defaults
CONTAINER_NAME=${CONTAINER_NAME:-express-postgres-dev}

echo "🛑 Stopping PostgreSQL development container..."
echo "📦 Container: ${CONTAINER_NAME}"

# Stop and remove container
docker stop ${CONTAINER_NAME} 2>/dev/null || echo "Container was not running"
docker rm ${CONTAINER_NAME} 2>/dev/null || echo "Container was already removed"

echo "✅ PostgreSQL container stopped and removed!"