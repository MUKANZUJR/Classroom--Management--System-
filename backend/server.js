/* eslint-env node */

const express = require('express');
const cors = require('cors');
const { uploadRoot } = require('./middleware/upload');
require('dotenv').config({ quiet: true });

if (process.env.DATABASE_URL) {
  console.log('DATABASE_URL is configured.')
} else {
  console.warn('Warning: DATABASE_URL not set. DB connections may fail.')
}

const app = express();

// Middleware
const FRONTEND_URL = process.env.FRONTEND_URL
app.use(FRONTEND_URL ? cors({ origin: FRONTEND_URL }) : cors());
app.use(express.json());
app.use('/uploads', express.static(uploadRoot));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/announcements', require('./routes/announcements'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/classrooms', require('./routes/classrooms'));
app.use('/api/grades', require('./routes/grades'));

// Basic route
app.get('/api', (req, res) => {
  res.json({ message: 'Classroom Management API is running' });
});

// Error handling middleware
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV}`)
})

// Global handlers to surface unexpected errors
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err && err.stack ? err.stack : err)
  // It's generally unsafe to continue after an uncaught exception
  process.exit(1)
})

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise Rejection:', reason)
})

// Graceful shutdown
function shutdown() {
  console.log('Shutting down server...')
  server.close(() => {
    console.log('HTTP server closed')
    process.exit(0)
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
