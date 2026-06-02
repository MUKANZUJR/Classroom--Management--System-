/* eslint-env node */
const bcrypt = require('bcryptjs');
require('dotenv').config({ quiet: true });

// Reuse the shared pool and DB config from backend/config/database.js
const pool = require('../config/database');

const users = [
  { email: 'john.admin@test.com', password: 'password123', fullName: 'John Admin', role: 'admin' },
  { email: 'jane.lecturer@test.com', password: 'password123', fullName: 'Jane Lecturer', role: 'lecturer' },
  { email: 'john.student@test.com', password: 'password123', fullName: 'John Student', role: 'student' },
];

async function seed() {
  for (const user of users) {
    const hash = await bcrypt.hash(user.password, 10);
    await pool.query(
      'INSERT INTO users (email, password_hash, full_name, role) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING',
      [user.email, hash, user.fullName, user.role]
    );
    console.log('Seeded: ' + user.email);
  }
  try {
    await pool.end();
  } catch (err) {
    console.warn('Error closing DB pool after seeding:', err.message || err)
  }
}

seed().catch(console.error);
