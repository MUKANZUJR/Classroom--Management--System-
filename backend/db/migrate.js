/* eslint-env node */
require('dotenv').config({ quiet: true })

const pool = require('../config/database')

const migrations = [
  {
    name: 'add announcement priority',
    sql: "ALTER TABLE announcements ADD COLUMN IF NOT EXISTS priority VARCHAR(50) DEFAULT 'medium'",
  },
  {
    name: 'create departments table',
    sql: `CREATE TABLE IF NOT EXISTS departments (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) UNIQUE NOT NULL,
      created_by INT REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  },
  {
    name: 'add user department',
    sql: 'ALTER TABLE users ADD COLUMN IF NOT EXISTS department VARCHAR(255)',
  },
  {
    name: 'add user phone',
    sql: 'ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(50)',
  },
  {
    name: 'add user school id',
    sql: 'ALTER TABLE users ADD COLUMN IF NOT EXISTS school_id VARCHAR(100) UNIQUE',
  },
  {
    name: 'create password reset tokens table',
    sql: `CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      token VARCHAR(255) UNIQUE NOT NULL,
      delivery_method VARCHAR(50) DEFAULT 'email',
      expires_at TIMESTAMP NOT NULL,
      used_at TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  },
  {
    name: 'add assignment file url',
    sql: 'ALTER TABLE assignments ADD COLUMN IF NOT EXISTS file_url VARCHAR(500)',
  },
  {
    name: 'add assignment file name',
    sql: 'ALTER TABLE assignments ADD COLUMN IF NOT EXISTS file_name VARCHAR(255)',
  },
]

async function migrate() {
  for (const migration of migrations) {
    await pool.query(migration.sql)
    console.log(`Applied migration: ${migration.name}`)
  }

  await pool.end()
}

migrate().catch(async (error) => {
  console.error('Migration failed:', error.message || error)
  try {
    await pool.end()
  } catch {
    // Ignore shutdown errors after a failed migration.
  }
  process.exit(1)
})
