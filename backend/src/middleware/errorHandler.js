const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);
  const message =
    err.name === 'ValidationError'
      ? Object.values(err.errors || {})
          .map((e) => e.message)
          .join(', ')
      : err.message || 'Internal Server Error';

  if (process.env.NODE_ENV !== 'production') {
    console.error('[API Error]:', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
