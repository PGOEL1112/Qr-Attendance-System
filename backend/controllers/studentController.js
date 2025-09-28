const User = require('../models/User');

// Get all students (for admin)
exports.getAllStudents = async (req,res) => {
  const students = await User.find({ role: 'student' });
  res.json(students);
};

exports.getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};


// Approve a student
exports.approveStudent = async (req,res) => {
  const student = await User.findById(req.params.id);
  if(!student) return res.status(404).json({ message: 'Student not found' });

  student.approved = true;
  await student.save();
  res.json({ message: 'Student approved' });
};
