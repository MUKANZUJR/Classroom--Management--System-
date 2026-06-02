const { Pool } = require('pg');
require('dotenv').config({ quiet: true });

// Build a robust DB config from either DATABASE_URL or individual DB_* vars.
function buildDbConfig() {
  // Prefer explicit DB_* env vars if provided
  const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME, DB_SSL } = process.env

  if (DB_HOST || DB_USER || DB_NAME) {
    console.log('Using DB_* environment variables for DB connection.')
    return {
      host: DB_HOST,
      port: DB_PORT ? parseInt(DB_PORT, 10) : undefined,
      user: DB_USER,
      password: DB_PASS ? String(DB_PASS) : undefined,
      database: DB_NAME,
      ssl: DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
    }
  }

  // Fallback to DATABASE_URL
  const raw = process.env.DATABASE_URL
  if (!raw) {
    console.error('DATABASE_URL or DB_* variables must be set for DB connection')
    return { connectionString: null }
  }

  try {
    const connStr = String(raw)
    console.log('Using DATABASE_URL for DB connection.')
    return { connectionString: connStr }
  } catch (err) {
    console.error('Failed to parse DATABASE_URL:', err)
    return { connectionString: null }
  }
}

const dbConfig = buildDbConfig()

// If no valid DB config is available, export a stub that throws helpful errors
if (!dbConfig || (!dbConfig.connectionString && !dbConfig.host)) {
  console.error('No valid DB configuration detected; exporting stubbed DB client.')
  module.exports = {
    query: async () => {
      throw new Error('Database not configured. Set DATABASE_URL or DB_* environment variables.')
    },
    end: async () => {},
  }
} else {
  const pool = new Pool(dbConfig)

  pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err)
  })

  module.exports = pool
}
