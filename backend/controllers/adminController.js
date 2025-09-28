const User = require('../models/User');
const Course = require('../models/Course');
const Attendance = require('../models/Attendance');

exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' });
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('teacher_id', 'name email');
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Attendance.aggregate([
      {
        $group: {
          _id: "$session_id",
          present: { $sum: { $cond: [{ $eq: ["$status", "Present"] }, 1, 0] } },
          late: { $sum: { $cond: [{ $eq: ["$status", "Late"] }, 1, 0] } },
          denied: { $sum: { $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] } }
        }
      }
    ]);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};
