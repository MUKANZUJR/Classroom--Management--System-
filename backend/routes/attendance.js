const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const {
  getAttendance,
  markAttendance,
  markBulkAttendance,
} = require('../controllers/attendanceController');

const router = express.Router();

router.get('/:classroomId', authMiddleware, getAttendance);
router.post('/', authMiddleware, markAttendance);
router.post('/bulk', authMiddleware, markBulkAttendance);

module.exports = router;
