const Attendance = require('../models/Attendance');
const ClassSession = require('../models/ClassSession');
const User = require('../models/User');

// Mark attendance
const Session = require('../models/Session');
const jwt = require('jsonwebtoken');

exports.markAttendance = async (req, res) => {
  const { qrToken } = req.body;
  const studentId = req.user._id; // user must be logged in

  try {
    const decoded = jwt.verify(qrToken, process.env.JWT_SECRET);
    const session = await Session.findById(decoded.sessionId);

    if (!session) return res.status(404).json({ message: "Session not found" });

    // Add attendance logic (avoid duplicates)
    if (!session.attendees) session.attendees = [];
    if (session.attendees.includes(studentId)) {
      return res.status(400).json({ message: "Already marked attendance" });
    }

    session.attendees.push(studentId);
    await session.save();

    res.json({ message: "Attendance marked successfully" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invalid or expired QR code" });
  }
};
