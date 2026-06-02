const express = require('express');
const { authMiddleware, requireRole } = require('../middleware/auth');
const {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcementController');
const pool = require('../config/database');

const router = express.Router();

// Get all announcements (system-wide or by classroom)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { classroomId } = req.query;
    
    if (classroomId) {
      // Get announcements for specific classroom
      const result = await pool.query(
        `SELECT a.*, u.full_name as created_by_name 
         FROM announcements a 
         JOIN users u ON a.created_by = u.id 
         WHERE a.classroom_id = $1 
         ORDER BY a.created_at DESC`,
        [classroomId]
      );
      return res.json(result.rows);
    }
    
    // Get all announcements (for admin dashboard)
    const result = await pool.query(
      `SELECT a.*, u.full_name as created_by_name, c.name as classroom_name
       FROM announcements a 
       JOIN users u ON a.created_by = u.id 
       LEFT JOIN classrooms c ON a.classroom_id = c.id
       ORDER BY a.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get announcements for specific classroom
router.get('/:classroomId', authMiddleware, getAnnouncements);
router.post('/', authMiddleware, requireRole(['admin', 'lecturer']), createAnnouncement);
router.put('/:id', authMiddleware, requireRole(['admin', 'lecturer']), updateAnnouncement);
router.delete('/:id', authMiddleware, requireRole(['admin', 'lecturer']), deleteAnnouncement);

module.exports = router;
