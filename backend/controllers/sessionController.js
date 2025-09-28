const Session = require('../models/Session');

// Create new session (teacher only)
exports.createSession = async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'teacher') {
      return res.status(403).json({ message: "Only teachers can create sessions" });
    }

    // Create session first to get Mongo _id
    const newSession = await Session.create({
      teacher: req.user._id,
      course: req.body.course || null,
      start_time: req.body.start_time || new Date(),
      end_time: req.body.end_time || null,
      qr_token: '', // placeholder for now
      qr_expires_at: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    });

    // Generate JWT token for QR
    const qrToken = jwt.sign(
      { sessionId: newSession._id, teacherId: req.user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    newSession.qr_token = qrToken;
    await newSession.save();

    res.status(201).json(newSession);
  } catch (err) {
    console.error("Error creating session:", err);
    res.status(500).json({ message: "Server error creating session" });
  }
};
// Get all sessions
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find()
      .populate('teacher', 'name email') // optional: show teacher info
      .sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    console.error("Error fetching sessions:", err);
    res.status(500).json({ message: 'Server error fetching sessions' });
  }
};

// Delete session (only teacher who created it)
exports.deleteSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    if (session.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this session" });
    }

    await session.deleteOne();
    res.json({ message: "Session deleted successfully" });
  } catch (err) {
    console.error("Error deleting session:", err);
    res.status(500).json({ message: "Server error deleting session" });
  }
};
