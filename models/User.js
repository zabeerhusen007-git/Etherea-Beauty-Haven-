const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        phone: { type: String, default: '', trim: true },
        role: { type: String, enum: ['member', 'admin'], default: 'member' },
        skinPreference: { type: String, default: 'Hydration & Glow' },
        ritualNotes: {
            summary: { type: String, default: '' },
            amStep: { type: String, default: '' },
            pmStep: { type: String, default: '' },
            recommendedService: { type: String, default: '' },
            climateNote: { type: String, default: '' },
            updatedAt: { type: String, default: '' }
        }
    },
    { timestamps: true }
);

userSchema.add({
    passwordHash: { type: String, required: true }
});

module.exports = mongoose.model('User', userSchema);
