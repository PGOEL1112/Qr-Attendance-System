const express = require('express');
const router = express.Router();
const { getStudentProfile } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getStudentProfile);

module.exports = router;
