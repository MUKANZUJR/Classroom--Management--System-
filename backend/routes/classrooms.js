const express = require('express');
const { authMiddleware, requireRole } = require('../middleware/auth');
const {
  getClassrooms,
  getClassroom,
  createClassroom,
  joinClassroom,
  updateClassroom,
  deleteClassroom,
} = require('../controllers/classroomController');

const router = express.Router();

router.get('/', authMiddleware, getClassrooms);
router.get('/lecturers/list', authMiddleware, async (req, res) => {
  try {
    const pool = require('../config/database');
    const result = await pool.query(
      'SELECT id, full_name, email, department FROM users WHERE role = $1 ORDER BY full_name ASC',
      ['lecturer']
    );
    res.json({ lecturers: result.rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get('/:id', authMiddleware, getClassroom);
router.post('/', authMiddleware, requireRole(['admin', 'lecturer']), createClassroom);
router.post('/join', authMiddleware, requireRole(['student']), joinClassroom);
router.put('/:id', authMiddleware, requireRole(['admin', 'lecturer']), updateClassroom);
router.delete('/:id', authMiddleware, requireRole(['admin', 'lecturer']), deleteClassroom);

module.exports = router;
