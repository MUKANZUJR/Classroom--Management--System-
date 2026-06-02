const pool = require('../config/database');

// Get attendance for a classroom
const getAttendance = async (req, res) => {
  try {
    const { classroomId } = req.params;

    const result = await pool.query(
      `SELECT a.*, u.full_name as student_name 
       FROM attendance a 
       JOIN users u ON a.student_id = u.id 
       WHERE a.classroom_id = $1 
       ORDER BY a.attendance_date DESC`,
      [classroomId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark attendance
const markAttendance = async (req, res) => {
  try {
    const { classroomId, studentId, attendanceDate, status } = req.body;

    if (!attendanceDate || !status) {
      return res.status(400).json({ message: 'Attendance date and status are required' });
    }

    const result = await pool.query(
      `INSERT INTO attendance (classroom_id, student_id, attendance_date, status) 
       VALUES ($1, $2, $3, $4) 
       ON CONFLICT (classroom_id, student_id, attendance_date) 
       DO UPDATE SET status = $4, created_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [classroomId, studentId, attendanceDate, status]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark multiple attendance
const markBulkAttendance = async (req, res) => {
  try {
    const { classroomId, attendanceDate, records } = req.body;

    if (!records || !Array.isArray(records)) {
      return res.status(400).json({ message: 'Records must be an array' });
    }

    const values = records
      .map((r, i) => `($1, $${i * 3 + 2}, $${i * 3 + 3}, $${i * 3 + 4})`)
      .join(',');

    const params = [classroomId];
    records.forEach((r) => {
      params.push(r.studentId, attendanceDate, r.status);
    });

    const result = await pool.query(
      `INSERT INTO attendance (classroom_id, student_id, attendance_date, status) 
       VALUES ${values}
       ON CONFLICT (classroom_id, student_id, attendance_date) 
       DO UPDATE SET status = EXCLUDED.status
       RETURNING *`,
      params
    );

    res.status(201).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAttendance,
  markAttendance,
  markBulkAttendance,
};
