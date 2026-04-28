const express = require("express");
const studentController = require("../controllers/student.controller");
const validateObjectId = require("../middlewares/validateObjectId");

const router = express.Router();

router.get("/top", studentController.getTopStudents);
router.get("/stats/avg", studentController.getAverageScore);
router.get("/search", studentController.searchStudents);

router.post("/", studentController.createStudent);
router.get("/", studentController.getStudents);
router.get("/:id", validateObjectId, studentController.getStudentById);
router.put("/:id", validateObjectId, studentController.updateStudent);
router.delete("/:id", validateObjectId, studentController.deleteStudent);
router.patch("/:id/score", validateObjectId, studentController.updateStudentScore);

module.exports = router;
