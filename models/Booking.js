const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
    {
        ref: { type: String, required: true, unique: true },
        service: { type: String, required: true },
        price: { type: String, required: true },
        duration: { type: String, required: true },
        specialist: { type: String, required: true },
        date: { type: String, required: true },
        time: { type: String, required: true },
        guestName: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        phone: { type: String, required: true, trim: true },
        notes: { type: String, default: '' },
        aftercareNote: { type: String, default: '' },
        passCodeApplied: { type: String, default: '' },
        status: {
            type: String,
            enum: ['Confirmed', 'Checked-In', 'Completed', 'Cancelled'],
            default: 'Confirmed'
        }
    },
    { timestamps: true }
);

bookingSchema.index(
    { specialist: 1, date: 1, time: 1 },
    { unique: true, partialFilterExpression: { status: 'Confirmed' } }
);

module.exports = mongoose.model('Booking', bookingSchema);
