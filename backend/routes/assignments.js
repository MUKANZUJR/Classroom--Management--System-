const express = require('express');
const { authMiddleware, requireRole } = require('../middleware/auth');
const { getAssignments, createAssignment, updateAssignment, deleteAssignment } = require('../controllers/assignmentController');
const { upload } = require('../middleware/upload');
const pool = require('../config/database');
const router = express.Router();

// Get all assignments (general - for dashboard stats)
router.get('/', authMiddleware, async (req, res) => {
  try {
    // If admin, return all assignments. Otherwise, return user's assignments
    if (req.user.role === 'admin') {
      const result = await pool.query(
        `SELECT a.*, u.full_name as created_by_name, c.name as classroom_name
         FROM assignments a
         JOIN users u ON a.created_by = u.id
         JOIN classrooms c ON a.classroom_id = c.id
         ORDER BY a.due_date DESC`
      )
      return res.json(result.rows)
    }
    
    // For non-admin, return assignments from their classrooms
    const result = await pool.query(
      `SELECT DISTINCT a.*, u.full_name as created_by_name, c.name as classroom_name,
       s.submitted_at, s.submission_text, s.file_url
       FROM assignments a
       JOIN users u ON a.created_by = u.id
       JOIN classrooms c ON a.classroom_id = c.id
       LEFT JOIN assignment_submissions s ON s.assignment_id = a.id AND s.student_id = $1
       WHERE c.id IN (
         SELECT classroom_id FROM classroom_members WHERE user_id = $1
         UNION
         SELECT id FROM classrooms WHERE teacher_id = $1
       )
       ORDER BY a.due_date DESC`,
      [req.user.id]
    )
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:classroomId', authMiddleware, getAssignments);
router.post('/', authMiddleware, requireRole(['admin', 'lecturer']), upload.single('assignmentFile'), createAssignment);
router.post('/:id/submit', authMiddleware, requireRole(['student']), async (req, res) => {
  try {
    const { id } = req.params
    const { submissionText, fileUrl } = req.body

    if (!submissionText && !fileUrl) {
      return res.status(400).json({ message: 'Submission text or file URL is required' })
    }

    const assignmentResult = await pool.query(
      `SELECT a.id 
       FROM assignments a
       JOIN classroom_members cm ON cm.classroom_id = a.classroom_id
       WHERE a.id = $1 AND cm.user_id = $2`,
      [id, req.user.id]
    )

    if (assignmentResult.rows.length === 0) {
      return res.status(403).json({ message: 'You are not enrolled in this assignment classroom' })
    }

    const result = await pool.query(
      `INSERT INTO assignment_submissions (assignment_id, student_id, submission_text, file_url, submitted_at)
       VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
       ON CONFLICT (assignment_id, student_id)
       DO UPDATE SET submission_text = EXCLUDED.submission_text,
                     file_url = EXCLUDED.file_url,
                     submitted_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [id, req.user.id, submissionText || null, fileUrl || null]
    )

    res.status(201).json({ submission: result.rows[0] })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
});
router.put('/:id', authMiddleware, requireRole(['admin', 'lecturer']), upload.single('assignmentFile'), updateAssignment);
router.delete('/:id', authMiddleware, requireRole(['admin', 'lecturer']), deleteAssignment);

module.exports = router;
