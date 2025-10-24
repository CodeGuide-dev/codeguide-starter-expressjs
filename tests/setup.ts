import { beforeAll, afterAll, beforeEach, afterEach } from '@jest/globals';

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://postgres:password@localhost:5433/codeguide_starter_test';
process.env.BETTER_AUTH_SECRET = 'test-secret-key';
process.env.BETTER_AUTH_URL = 'http://localhost:3000';
process.env.CORS_ORIGIN = 'http://localhost:3000';
process.env.LOG_LEVEL = 'error';

// Global test setup
beforeAll(async () => {
  // Setup database or other global resources
  console.log('Setting up test environment...');
});

beforeEach(async () => {
  // Reset database or clean up before each test
});

afterEach(async () => {
  // Clean up after each test
});

afterAll(async () => {
  // Cleanup global resources
  console.log('Cleaning up test environment...');
});