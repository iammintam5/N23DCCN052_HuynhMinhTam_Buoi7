function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyPattern || {})[0] || "field";

    return res.status(409).json({
      message: `${duplicateField} already exists`,
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      details: Object.values(err.errors).map((error) => error.message),
    });
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    message: err.message || "Internal server error",
    details: err.details || null,
  });
}

module.exports = errorHandler;
