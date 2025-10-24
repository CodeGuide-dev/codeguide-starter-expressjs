-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS codeguide_starter;

-- Create user with specific permissions if needed
-- CREATE USER IF NOT EXISTS codeguide_user WITH PASSWORD 'your_secure_password';
-- GRANT ALL PRIVILEGES ON DATABASE codeguide_starter TO codeguide_user;

-- Set up basic extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create initial schema structure (optional, as Drizzle will handle this)
-- This file can be used for any database-level setup needed