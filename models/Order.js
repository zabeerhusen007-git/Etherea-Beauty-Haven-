const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        orderRef: { type: String, required: true, unique: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        guestName: { type: String, required: true, trim: true },
        phone: { type: String, default: '', trim: true },
        address: { type: String, default: 'Park Street Studio Pickup' },
        items: [
            {
                id: String,
                name: String,
                price: Number,
                qty: Number
            }
        ],
        subtotal: { type: Number, required: true },
        discount: { type: Number, default: 0 },
        total: { type: Number, required: true },
        passCodeApplied: { type: String, default: '' },
        paymentMethod: { type: String, default: 'UPI / Studio Pay' },
        status: { type: String, enum: ['Confirmed', 'Ready for Pickup', 'Delivered'], default: 'Confirmed' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
