const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.message === 'Invalid token') {
    return res.status(401).json({ message: 'Invalid token' });
  }

  if (err.message.includes('Unexpected token')) {
    return res.status(400).json({ message: 'Invalid JSON' });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {},
  });
};

module.exports = errorHandler;
