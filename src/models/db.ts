import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

import { config } from 'dotenv';

config()

// Create a connection pool
const pool = new Pool({
  connectionString: process.env['DATABASE_URL'],
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Create the drizzle instance
export const db = drizzle(pool, {
  schema,
  logger: process.env['NODE_ENV'] === 'development'
});

// Export the pool for direct queries if needed
export { pool };

// Export schema for easy access
export * from './schema';