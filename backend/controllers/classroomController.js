const pool = require('../config/database');

// Get all classrooms for a user
const getClassrooms = async (req, res) => {
  try {
    const userId = req.user.id;

    const query = req.user.role === 'admin'
      ? `SELECT c.*, u.full_name as teacher_name 
         FROM classrooms c 
         LEFT JOIN users u ON c.teacher_id = u.id 
         ORDER BY c.created_at DESC`
      : `SELECT c.*, u.full_name as teacher_name 
         FROM classrooms c 
         LEFT JOIN users u ON c.teacher_id = u.id 
         WHERE c.teacher_id = $1 OR c.id IN (
           SELECT classroom_id FROM classroom_members WHERE user_id = $1
         )
         ORDER BY c.created_at DESC`;

    const result = req.user.role === 'admin'
      ? await pool.query(query)
      : await pool.query(query, [userId]);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single classroom
const getClassroom = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT c.*, u.full_name as teacher_name 
       FROM classrooms c 
       LEFT JOIN users u ON c.teacher_id = u.id 
       WHERE c.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Classroom not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create classroom
const createClassroom = async (req, res) => {
  try {
    const { name, description, subject, teacherId, teacher_id } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Classroom name is required' });
    }

    const selectedTeacherId = teacher_id || teacherId || (req.user.role === 'lecturer' ? req.user.id : null);
    if (!selectedTeacherId) {
      return res.status(400).json({ message: 'Please select the lecturer teaching this classroom' });
    }

    const teacherResult = await pool.query(
      'SELECT id FROM users WHERE id = $1 AND role = $2',
      [selectedTeacherId, 'lecturer']
    );

    if (teacherResult.rows.length === 0) {
      return res.status(400).json({ message: 'Selected teacher must be a lecturer' });
    }

    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    const result = await pool.query(
      `INSERT INTO classrooms (name, description, subject, teacher_id, code) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [name, description, subject, selectedTeacherId, code]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Join classroom by code
const joinClassroom = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'Classroom code is required' });
    }

    const classroomResult = await pool.query('SELECT id FROM classrooms WHERE code = $1', [code]);

    if (classroomResult.rows.length === 0) {
      return res.status(404).json({ message: 'Classroom not found' });
    }

    const classroomId = classroomResult.rows[0].id;

    const result = await pool.query(
      `INSERT INTO classroom_members (classroom_id, user_id, role) 
       VALUES ($1, $2, 'student') 
       ON CONFLICT DO NOTHING
       RETURNING *`,
      [classroomId, req.user.id]
    );

    res.status(201).json({ message: 'Joined classroom successfully', classroomId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update classroom
const updateClassroom = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, subject, teacherId, teacher_id } = req.body;
    const selectedTeacherId = teacher_id || teacherId || null;

    if (selectedTeacherId) {
      const teacherResult = await pool.query(
        'SELECT id FROM users WHERE id = $1 AND role = $2',
        [selectedTeacherId, 'lecturer']
      );

      if (teacherResult.rows.length === 0) {
        return res.status(400).json({ message: 'Selected teacher must be a lecturer' });
      }
    }

    const result = await pool.query(
      `UPDATE classrooms 
       SET name = COALESCE($1, name), 
           description = COALESCE($2, description),
           subject = COALESCE($3, subject),
           teacher_id = COALESCE($4, teacher_id),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $5 
       RETURNING *`,
      [name, description, subject, selectedTeacherId, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Classroom not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete classroom
const deleteClassroom = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM classrooms WHERE id = $1', [id]);

    res.json({ message: 'Classroom deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getClassrooms,
  getClassroom,
  createClassroom,
  joinClassroom,
  updateClassroom,
  deleteClassroom,
};
