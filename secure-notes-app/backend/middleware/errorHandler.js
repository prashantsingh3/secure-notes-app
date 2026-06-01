function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource id" });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "Duplicate resource" });
  }

  res.status(error.statusCode || 500).json({
    message: error.message || "Internal server error",
  });
}

module.exports = errorHandler;
