const pool = require('../config/database');

// Get all announcements for a classroom
const getAnnouncements = async (req, res) => {
  try {
    const { classroomId } = req.params;

    const result = await pool.query(
      `SELECT a.*, u.full_name as created_by_name 
       FROM announcements a 
       JOIN users u ON a.created_by = u.id 
       WHERE a.classroom_id = $1 
       ORDER BY a.created_at DESC`,
      [classroomId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create announcement
const createAnnouncement = async (req, res) => {
  try {
    const { title, content, classroom_id, classroomId, priority } = req.body;
    const cId = classroom_id || classroomId; // support both field names

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const result = await pool.query(
      `INSERT INTO announcements (title, content, classroom_id, priority, created_by) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [title, content, cId || null, priority || 'medium', req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update announcement
const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, priority, classroom_id } = req.body;

    const result = await pool.query(
      `UPDATE announcements 
       SET title = $1, content = $2, priority = $3, classroom_id = $4, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $5 
       RETURNING *`,
      [title, content, priority || 'medium', classroom_id || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete announcement
const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM announcements WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};
