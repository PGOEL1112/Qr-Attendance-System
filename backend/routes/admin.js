const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getAllTeachers,
  getAllCourses,
  getReports
} = require('../controllers/adminController');

// Routes
router.get('/students', getAllStudents);
router.get('/teachers', getAllTeachers);
router.get('/courses', getAllCourses);
router.get('/reports', getReports);

module.exports = router;
