const User = require('../models/User');
const Course = require('../models/Course');


const Teacher = require('../models/Teacher'); // or User model if same

exports.getTeacherProfile = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.user.id); 
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get all teachers (for admin)
exports.getAllTeachers = async (req,res) => {
  const teachers = await User.find({ role: 'teacher' });
  res.json(teachers);
};
