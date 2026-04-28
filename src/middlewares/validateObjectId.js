const mongoose = require("mongoose");
const ApiError = require("../utils/ApiError");

function validateObjectId(req, res, next) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ApiError(400, "Student id is not a valid MongoDB ObjectId"));
  }

  next();
}

module.exports = validateObjectId;
