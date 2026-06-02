const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { validateEmail, validatePassword, validateRequired } = require('../utils/validators');
const { sendPasswordResetEmail } = require('../utils/mailer');

// Register
const register = async (req, res) => {
  try {
    const { email, password, fullName, role, schoolId, school_id } = req.body;
    const normalizedRole = role || 'student';
    const accountSchoolId = school_id || schoolId || null;

    validateRequired(email, 'Email');
    validateRequired(password, 'Password');
    validateRequired(fullName, 'Full name');
    if ((normalizedRole === 'student' || normalizedRole === 'lecturer') && !accountSchoolId) {
      return res.status(400).json({ message: `${normalizedRole === 'student' ? 'Student' : 'Lecturer'} ID is required` });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if (accountSchoolId) {
      const existingSchoolId = await pool.query('SELECT id FROM users WHERE school_id = $1', [accountSchoolId]);
      if (existingSchoolId.rows.length > 0) {
        return res.status(400).json({ message: 'This school ID is already registered' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (email, password_hash, full_name, role, school_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, full_name, role, school_id',
      [email, hashedPassword, fullName, normalizedRole, accountSchoolId]
    );

    const token = jwt.sign(
      { id: result.rows[0].id, email: result.rows[0].email, role: result.rows[0].role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    validateRequired(email, 'Email');
    validateRequired(password, 'Password');

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        role: user.role,
        schoolId: user.school_id,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update profile
const updateProfile = async (req, res) => {
  try {
    const { email, full_name, phone, department } = req.body;
    const userId = req.user.id;

    const profileName = full_name || req.body.name || null;

    const result = await pool.query(
      `UPDATE users 
       SET email = COALESCE($1, email), 
           full_name = COALESCE($2, full_name),
           department = COALESCE($3, department),
           phone = COALESCE($4, phone),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $5 
       RETURNING id, email, full_name, role, department, phone`,
      [email || null, profileName, department || null, phone || null, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'Profile updated successfully', user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { identifier, email, phone, deliveryMethod } = req.body;
    const lookup = identifier || email || phone;
    const method = ['email', 'sms', 'call'].includes(deliveryMethod) ? deliveryMethod : 'email';

    validateRequired(lookup, 'Email or phone number');

    const result = await pool.query(
      'SELECT id, email, phone FROM users WHERE email = $1 OR phone = $1 LIMIT 1',
      [lookup]
    );

    // Do not reveal whether an account exists.
    if (result.rows.length === 0) {
      return res.json({
        message: 'If an account exists, a reset code will be sent.',
      });
    }

    const user = result.rows[0];
    if ((method === 'sms' || method === 'call') && !user.phone) {
      return res.status(400).json({ message: 'No phone number is saved for this account' });
    }

    const token = crypto.randomInt(100000, 999999).toString();
    await pool.query(
      `INSERT INTO password_reset_tokens (user_id, token, delivery_method, expires_at)
       VALUES ($1, $2, $3, CURRENT_TIMESTAMP + INTERVAL '30 minutes')`,
      [user.id, token, method]
    );

    if (method !== 'email') {
      return res.status(400).json({ message: 'Password reset codes are only available by email' });
    }

    await sendPasswordResetEmail({ to: user.email, code: token });

    const response = {
      message: method === 'call'
        ? 'A password reset code was sent by phone call.'
        : method === 'sms'
          ? 'A password reset code was sent by SMS.'
          : 'A password reset code was sent by email.',
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, code, identifier, newPassword } = req.body;
    const resetToken = token || code;

    validateRequired(resetToken, 'Reset code');
    validateRequired(newPassword, 'New password');

    if (!validatePassword(newPassword)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const params = [resetToken];
    let query = `SELECT prt.* 
       FROM password_reset_tokens prt
       JOIN users u ON u.id = prt.user_id
       WHERE prt.token = $1 
         AND prt.used_at IS NULL 
         AND prt.expires_at > CURRENT_TIMESTAMP`;

    if (identifier) {
      params.push(identifier);
      query += ` AND (u.email = $2 OR u.phone = $2)`;
    }

    const tokenResult = await pool.query(query, params);

    if (tokenResult.rows.length === 0) {
      return res.status(400).json({ message: 'Reset code is invalid or expired' });
    }

    const resetRecord = tokenResult.rows[0];
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query('UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [
      hashedPassword,
      resetRecord.user_id,
    ]);
    await pool.query('UPDATE password_reset_tokens SET used_at = CURRENT_TIMESTAMP WHERE id = $1', [resetRecord.id]);

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!validatePassword(newPassword)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const userResult = await pool.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const passwordMatch = await bcrypt.compare(currentPassword, userResult.rows[0].password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [hashedPassword, userId]);

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update notifications preferences
const updateNotifications = async (req, res) => {
  try {
    // In a real app, you'd store these in a separate notifications_preferences table
    // For now, just return success
    res.json({ message: 'Notification preferences updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, updateProfile, changePassword, updateNotifications, forgotPassword, resetPassword };
