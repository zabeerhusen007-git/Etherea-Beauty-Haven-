const mongoose = require('mongoose');

const passSchema = new mongoose.Schema(
    {
        code: { type: String, required: true, unique: true, uppercase: true, trim: true },
        title: { type: String, required: true },
        kind: { type: String, enum: ['suite-pass', 'gift-card'], default: 'suite-pass' },
        totalCredits: { type: Number, default: 3 },
        creditsRemaining: { type: Number, default: 3 },
        balanceInr: { type: Number, default: 0 },
        ownerEmail: { type: String, required: true, lowercase: true, trim: true },
        recipientName: { type: String, default: '' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Pass', passSchema);
