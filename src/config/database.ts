import { Pool } from 'pg';
import { logger } from '../utils/logger';

/**
 * Database configuration using a connection pool.
 * This ensures efficient resource management by reusing existing connections.
 */
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'invoice_db',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '5432'),
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
});

pool.on('error', (err) => {
  logger.error('Unexpected error on idle database client', err);
  process.exit(-1);
});

export default {
  /**
   * Helper to run queries using the pool.
   */
  query: (text: string, params?: any[]) => {
    logger.debug(`Executing query: ${text}`);
    return pool.query(text, params);
  },
  
  /**
   * Closes all connections in the pool.
   */
  close: () => pool.end(),
};