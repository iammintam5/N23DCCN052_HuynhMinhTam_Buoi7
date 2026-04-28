const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const { STUDENT_MAJORS } = require("../constants/student");
const studentService = require("../services/student.service");

function ensureValidMajor(major) {
  if (major && !STUDENT_MAJORS.includes(major)) {
    throw new ApiError(400, `major must be one of: ${STUDENT_MAJORS.join(", ")}`);
  }
}

const createStudent = asyncHandler(async (req, res) => {
  ensureValidMajor(req.body.major);

  const student = await studentService.createStudent(req.body);

  res.status(201).json({
    message: "Student created successfully",
    student,
  });
});

const getStudents = asyncHandler(async (req, res) => {
  ensureValidMajor(req.query.major);

  const result = await studentService.getStudents(req.query);

  res.json(result);
});

const getStudentById = asyncHandler(async (req, res) => {
  const student = await studentService.getStudentById(req.params.id);

  res.json(student);
});

const updateStudent = asyncHandler(async (req, res) => {
  ensureValidMajor(req.body.major);

  const student = await studentService.updateStudent(req.params.id, req.body);

  res.json({
    message: "Student updated successfully",
    student,
  });
});

const deleteStudent = asyncHandler(async (req, res) => {
  await studentService.softDeleteStudent(req.params.id);

  res.json({
    message: "Student deleted successfully",
  });
});

const updateStudentScore = asyncHandler(async (req, res) => {
  const requestKeys = Object.keys(req.body);

  if (requestKeys.length !== 1 || !requestKeys.includes("score")) {
    throw new ApiError(400, "Only the score field can be updated");
  }

  const { score } = req.body;

  if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
    throw new ApiError(400, "score must be a number between 0 and 100");
  }

  const student = await studentService.updateStudentScore(req.params.id, score);

  res.json({
    message: "Student score updated successfully",
    student,
  });
});

const getTopStudents = asyncHandler(async (req, res) => {
  const students = await studentService.getTopStudents(req.query.limit);

  res.json({
    students,
  });
});

const getAverageScore = asyncHandler(async (req, res) => {
  const stats = await studentService.getAverageScore();

  res.json(stats);
});

const searchStudents = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q || !q.trim()) {
    throw new ApiError(400, "q query parameter is required");
  }

  const students = await studentService.searchStudents(q.trim());

  res.json({
    keyword: q.trim(),
    totalItems: students.length,
    students,
  });
});

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  updateStudentScore,
  getTopStudents,
  getAverageScore,
  searchStudents,
};
