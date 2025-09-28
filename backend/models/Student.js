const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    roll_no: { type: String, required: true, unique: true },
    email: { type: String },
    password: { type: String, required: true },
    face_encoding: { type: Array }, // store face encoding array
    late_count: { type: Number, default: 0 },
    reward_points: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
