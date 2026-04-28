const mongoose = require("mongoose");
const { STUDENT_MAJORS } = require("../constants/student");

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: [true, "studentId is required"],
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    score: {
      type: Number,
      min: [0, "score must be at least 0"],
      max: [100, "score must be at most 100"],
      default: 0,
    },
    major: {
      type: String,
      enum: {
        values: STUDENT_MAJORS,
        message: `major must be one of: ${STUDENT_MAJORS.join(", ")}`,
      },
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

studentSchema.index({ name: "text" });

module.exports = mongoose.model("Student", studentSchema);
