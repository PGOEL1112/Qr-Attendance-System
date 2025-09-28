const express = require('express');
const router = express.Router();
const { getCourses, startSession } = require('../controllers/classController');
const { protect, teacherOnly } = require('../middleware/authMiddleware');

router.get('/', protect, teacherOnly, getCourses);
router.post('/start', protect, teacherOnly, startSession);

module.exports = router;
