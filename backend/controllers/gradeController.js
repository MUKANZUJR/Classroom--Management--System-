const pool = require('../config/database');

// Get grades for a classroom or student
const getGrades = async (req, res) => {
  try {
    const { classroomId, studentId } = req.query;

    let query = 'SELECT g.*, u.full_name as student_name, a.title as assignment_title FROM grades g JOIN users u ON g.student_id = u.id LEFT JOIN assignments a ON g.assignment_id = a.id';
    const params = [];

    if (classroomId) {
      query += ' WHERE g.classroom_id = $1';
      params.push(classroomId);
    }

    if (studentId) {
      query += params.length > 0 ? ' AND g.student_id = $' + (params.length + 1) : ' WHERE g.student_id = $1';
      params.push(studentId);
    }

    query += ' ORDER BY g.created_at DESC';

    const result = await pool.query(query, params);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create or update grade
const setGrade = async (req, res) => {
  try {
    const { studentId, assignmentId, classroomId, score, maxScore } = req.body;

    if (!studentId || !assignmentId || score === undefined) {
      return res.status(400).json({ message: 'Student ID, assignment ID, and score are required' });
    }

    const result = await pool.query(
      `INSERT INTO grades (student_id, assignment_id, classroom_id, score, max_score) 
       VALUES ($1, $2, $3, $4, $5) 
       ON CONFLICT (student_id, assignment_id) 
       DO UPDATE SET score = $4, max_score = $5, updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [studentId, assignmentId, classroomId, score, maxScore || 100]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student grades
const getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;

    const result = await pool.query(
      `SELECT g.*, a.title as assignment_title, c.name as classroom_name
       FROM grades g 
       LEFT JOIN assignments a ON g.assignment_id = a.id
       LEFT JOIN classrooms c ON g.classroom_id = c.id
       WHERE g.student_id = $1
       ORDER BY g.created_at DESC`,
      [studentId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getGrades,
  setGrade,
  getStudentGrades,
};
