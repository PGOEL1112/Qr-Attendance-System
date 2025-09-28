const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    start_time: { type: Date, required: true },
    end_time: { type: Date },
    qr_token: { type: String },
    qr_expires_at: { type: Date },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });


module.exports = mongoose.model('Session', sessionSchema);
