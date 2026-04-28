const Student = require("../models/student.model");
const ApiError = require("../utils/ApiError");
const { parsePositiveInteger } = require("../utils/pagination");

async function createStudent(payload) {
  return Student.create(payload);
}

async function getStudents(query) {
  const page = parsePositiveInteger(query.page, 1);
  const limit = parsePositiveInteger(query.limit, 10);
  const filter = { isActive: true };

  if (query.major) {
    filter.major = query.major;
  }

  const skip = (page - 1) * limit;

  const [students, totalItems] = await Promise.all([
    Student.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Student.countDocuments(filter),
  ]);

  return {
    students,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit) || 1,
    },
  };
}

async function getStudentById(id) {
  const student = await Student.findOne({ _id: id, isActive: true });

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  return student;
}

async function updateStudent(id, payload) {
  const student = await Student.findOneAndUpdate(
    { _id: id, isActive: true },
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  return student;
}

async function softDeleteStudent(id) {
  const student = await Student.findOneAndUpdate(
    { _id: id, isActive: true },
    { isActive: false },
    { new: true }
  );

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  return student;
}

async function updateStudentScore(id, score) {
  const student = await Student.findOneAndUpdate(
    { _id: id, isActive: true },
    { score },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  return student;
}

async function getTopStudents(limitValue) {
  const limit = parsePositiveInteger(limitValue, 5);

  return Student.find({ isActive: true })
    .sort({ score: -1, createdAt: 1 })
    .limit(limit);
}

async function getAverageScore() {
  const [stats] = await Student.aggregate([
    {
      $match: {
        isActive: true,
      },
    },
    {
      $group: {
        _id: null,
        averageScore: { $avg: "$score" },
        totalStudents: { $sum: 1 },
      },
    },
  ]);

  return {
    averageScore: stats ? Number(stats.averageScore.toFixed(2)) : 0,
    totalStudents: stats ? stats.totalStudents : 0,
  };
}

async function searchStudents(keyword) {
  return Student.find({
    isActive: true,
    name: {
      $regex: keyword,
      $options: "i",
    },
  }).sort({ name: 1 });
}

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  softDeleteStudent,
  updateStudentScore,
  getTopStudents,
  getAverageScore,
  searchStudents,
};
