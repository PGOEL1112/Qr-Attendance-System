const Course = require('../models/Course');
const ClassSession = require('../models/ClassSession');
const { generateQR } = require('../utils/qrGenerator');

// Get all courses (teacher dashboard)
exports.getCourses = async (req,res) => {
  const courses = await Course.find();
  res.json(courses);
};

// Start session
exports.startSession = async (req,res) => {
  const { course_id } = req.body;
  const course = await Course.findById(course_id);
  if(!course) return res.status(404).json({ message: 'Course not found' });

  const qr_code = await generateQR({ course_id: course._id });
  const session = await ClassSession.create({ course: course._id, qr_code });
  res.json({
    id: session._id,
    course_name: course.name,
    qr_code: session.qr_code
  });
};
