const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const {
  getGrades,
  setGrade,
  getStudentGrades,
} = require('../controllers/gradeController');

const router = express.Router();

router.get('/', authMiddleware, getGrades);
router.get('/student/:studentId', authMiddleware, getStudentGrades);
router.post('/', authMiddleware, setGrade);

module.exports = router;
