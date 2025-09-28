const express = require('express');
const router = express.Router();
const { getTeacherProfile } = require('../controllers/teacherController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getTeacherProfile); // <- Error happens here
module.exports = router;
