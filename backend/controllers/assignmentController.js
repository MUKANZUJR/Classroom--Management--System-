const pool = require('../config/database');

const getUploadedAssignmentFile = (file) => {
  if (!file) {
    return {
      fileUrl: null,
      fileName: null,
    };
  }

  return {
    fileUrl: `/uploads/assignments/${file.filename}`,
    fileName: file.originalname,
  };
};

// Get assignments for a classroom
const getAssignments = async (req, res) => {
  try {
    const { classroomId } = req.params;

    const result = await pool.query(
      `SELECT a.*, u.full_name as created_by_name 
       FROM assignments a 
       JOIN users u ON a.created_by = u.id 
       WHERE a.classroom_id = $1 
       ORDER BY a.due_date DESC`,
      [classroomId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create assignment
const createAssignment = async (req, res) => {
  try {
    const { title, description, classroomId, dueDate, totalPoints } = req.body;
    const { fileUrl, fileName } = getUploadedAssignmentFile(req.file);

    const assignmentTitle = title || fileName;

    if (!assignmentTitle || !classroomId) {
      return res.status(400).json({ message: 'Assignment title or file and classroom ID are required' });
    }

    const result = await pool.query(
      `INSERT INTO assignments (title, description, file_url, file_name, classroom_id, created_by, due_date, total_points) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [assignmentTitle, description, fileUrl, fileName, classroomId, req.user.id, dueDate || null, totalPoints || 100]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update assignment
const updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, totalPoints } = req.body;
    const { fileUrl, fileName } = getUploadedAssignmentFile(req.file);

    const result = await pool.query(
      `UPDATE assignments 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description), 
           due_date = COALESCE($3, due_date),
           total_points = COALESCE($4, total_points),
           file_url = COALESCE($5, file_url),
           file_name = COALESCE($6, file_name),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $7 
       RETURNING *`,
      [title, description, dueDate || null, totalPoints, fileUrl, fileName, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete assignment
const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM assignments WHERE id = $1', [id]);

    res.json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment,
};
