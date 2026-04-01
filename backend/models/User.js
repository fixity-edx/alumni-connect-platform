const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'alumni', 'admin'],
        default: 'student',
    },
    batch: {
        type: String, // e.g., "2023" for alumni or current batch for students
    },
    department: {
        type: String,
    },
    skills: {
        type: [String],
    },
    bio: {
        type: String,
    },
    currentPosition: {
        type: String, // For alumni
    },
    company: {
        type: String, // For alumni
    },
    isVerified: {
        type: Boolean,
        default: false, // For alumni/admin approval
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('User', UserSchema);
