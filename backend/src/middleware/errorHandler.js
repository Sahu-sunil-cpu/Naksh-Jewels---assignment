/**
 * Global error handling middleware
 * Catches unhandled errors and returns a clean JSON response
 */
const errorHandler = (err, req, res, _next) => {
  console.error(`[Error] ${err.message}`);

  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
  });
};

module.exports = errorHandler;
