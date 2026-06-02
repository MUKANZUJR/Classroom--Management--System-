const express = require('express');
const { register, login, updateProfile, changePassword, updateNotifications, forgotPassword, resetPassword } = require('../controllers/authController');
const { authMiddleware, requireRole } = require('../middleware/auth');
const pool = require('../config/database');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// Profile endpoints (requires auth)
router.put('/profile', authMiddleware, updateProfile);
router.post('/change-password', authMiddleware, changePassword);
router.put('/notifications', authMiddleware, updateNotifications);

// Departments
router.get('/departments', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, created_at FROM departments ORDER BY name ASC')
    res.json({ departments: result.rows })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/departments', authMiddleware, requireRole(['admin']), async (req, res) => {
  try {
    const { name } = req.body
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Department name is required' })
    }

    const result = await pool.query(
      `INSERT INTO departments (name, created_by) 
       VALUES ($1, $2) 
       ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
       RETURNING id, name, created_at`,
      [name.trim(), req.user.id]
    )
    res.status(201).json({ department: result.rows[0] })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get all users (general - for dashboard stats, but limited based on role)
router.get('/users', authMiddleware, async (req, res) => {
  try {
    // If admin, return all users
    if (req.user.role === 'admin') {
      const result = await pool.query('SELECT id, email, full_name, role, school_id, department, is_active, created_at FROM users ORDER BY created_at DESC')
      return res.json({ users: result.rows })
    }
    
    // For non-admin, only return count of students (for dashboard stats)
    const result = await pool.query('SELECT id, email, full_name, role, school_id FROM users WHERE role = $1 LIMIT 100', ['student'])
    res.json({ users: result.rows })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Update user (admin only)
router.put('/users/:id', authMiddleware, requireRole(['admin']), async (req, res) => {
  try {
    const { full_name, email, role, school_id, schoolId } = req.body
    const accountSchoolId = school_id || schoolId || null
    await pool.query('UPDATE users SET full_name=$1, email=$2, role=$3, school_id=$4 WHERE id=$5', [full_name, email, role, accountSchoolId, req.params.id])
    res.json({ message: 'User updated successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Delete user (admin only)
router.delete('/users/:id', authMiddleware, requireRole(['admin']), async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id=$1', [req.params.id])
    res.json({ message: 'User deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router;
