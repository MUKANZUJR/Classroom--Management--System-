const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

const requireRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

const teacherMiddleware = (req, res, next) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'lecturer') {
    return res.status(403).json({ message: 'Only teachers can perform this action' });
  }
  next();
};

module.exports = { authMiddleware, requireRole, teacherMiddleware };