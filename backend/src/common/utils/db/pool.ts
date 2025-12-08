import { Pool } from 'pg';
import { config } from '../../config/env';

if (!config.databaseUrl) {
  console.error('DATABASE_URL is not set. Postgres connection may fail.');
}

export const pool = new Pool({
  connectionString: config.databaseUrl,
});
