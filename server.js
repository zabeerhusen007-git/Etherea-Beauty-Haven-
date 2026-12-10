/**
 * Etherea Beauty Haven — Full-Stack Express + MongoDB Server
 * Supports real-time slot locking, rescheduling, apothecary orders,
 * ritual passes/gift cards, skin diagnostics, and reception admin console,
 * with automatic local JSON fallback when MongoDB is unavailable.
 */
const path = require('path');
const fs = require('fs');
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserModel = require('./models/User');
const BookingModel = require('./models/Booking');
const OrderModel = require('./models/Order');
const PassModel = require('./models/Pass');
const BlockedDateModel = require('./models/BlockedDate');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'etherea-kolkata-studio-secret-dev';
const DATA_DIR = path.join(__dirname, 'data');
const STORE_FILE = path.join(DATA_DIR, 'etherea-store.json');

let useMongo = false;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

/* --- JSON Persistence Fallback --- */
function defaultJsonStore() {
    return { users: [], bookings: [], orders: [], passes: [], blockedDates: [] };
}

function readJsonStore() {
    try {
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        if (!fs.existsSync(STORE_FILE)) {
            fs.writeFileSync(STORE_FILE, JSON.stringify(defaultJsonStore(), null, 2));
        }
        const parsed = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
        return Object.assign(defaultJsonStore(), parsed);
    } catch (_) {
        return defaultJsonStore();
    }
}

function writeJsonStore(data) {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2));
}

function sanitizeUser(u) {
    return {
        id: String(u._id || u.id),
        name: u.name,
        email: u.email,
        phone: u.phone || '',
        role: u.role || 'member',
        skinPreference: u.skinPreference || 'Hydration & Glow',
        ritualNotes: u.ritualNotes || null
    };
}

function formatBooking(b) {
    return {
        id: b.ref || b.id,
        service: b.service,
        price: b.price,
        duration: b.duration,
        specialist: b.specialist,
        date: b.date,
        time: b.time,
        guestName: b.guestName,
        email: b.email,
        phone: b.phone,
        notes: b.notes || '',
        aftercareNote: b.aftercareNote || '',
        passCodeApplied: b.passCodeApplied || '',
        status: b.status || 'Confirmed',
        createdAt: b.createdAt
    };
}

function signToken(user) {
    return jwt.sign(
        { id: String(user._id || user.id), email: user.email, role: user.role || 'member' },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

function authMiddleware(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ ok: false, error: 'Authentication required.' });

    try {
        req.auth = jwt.verify(token, JWT_SECRET);
        return next();
    } catch (_) {
        return res.status(401).json({ ok: false, error: 'Session expired. Please sign in again.' });
    }
}

function adminMiddleware(req, res, next) {
    if (!req.auth || req.auth.role !== 'admin') {
        return res.status(403).json({ ok: false, error: 'Studio reception access required.' });
    }
    return next();
}

async function seedStudioAdmin() {
    const adminEmail = 'studio@ethereabeauty.in';
    const passwordHash = await bcrypt.hash('EthereaStudio2026!', 10);

    if (useMongo) {
        const exists = await UserModel.findOne({ email: adminEmail });
        if (!exists) {
            await UserModel.create({
                name: 'Ananya Sen (Studio Reception)',
                email: adminEmail,
                phone: '+91 98765 43210',
                role: 'admin',
                skinPreference: 'Barrier Calm & Sensitive Care',
                passwordHash
            });
        }
        const samplePass = await PassModel.findOne({ code: 'ETH-CALM-3000' });
        if (!samplePass) {
            await PassModel.create({
                code: 'ETH-CALM-3000',
                title: 'Etherea Welcome Gift Credit',
                kind: 'gift-card',
                totalCredits: 0,
                creditsRemaining: 0,
                balanceInr: 1500,
                ownerEmail: adminEmail,
                recipientName: 'Park Street Guest'
            });
        }
    } else {
        const store = readJsonStore();
        if (!store.users.some(u => u.email === adminEmail)) {
            store.users.push({
                id: 'usr_studio_admin',
                name: 'Ananya Sen (Studio Reception)',
                email: adminEmail,
                phone: '+91 98765 43210',
                role: 'admin',
                skinPreference: 'Barrier Calm & Sensitive Care',
                ritualNotes: null,
                passwordHash,
                createdAt: new Date().toISOString()
            });
        }
        if (!store.passes.some(p => p.code === 'ETH-CALM-3000')) {
            store.passes.push({
                code: 'ETH-CALM-3000',
                title: 'Etherea Welcome Gift Credit',
                kind: 'gift-card',
                totalCredits: 0,
                creditsRemaining: 0,
                balanceInr: 1500,
                ownerEmail: adminEmail,
                recipientName: 'Park Street Guest',
                createdAt: new Date().toISOString()
            });
        }
        writeJsonStore(store);
    }
}

/* --- Health Check --- */
app.get('/favicon.ico', (_req, res) => res.status(204).end());

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, storage: useMongo ? 'mongodb' : 'json-store' });
});

/* --- Auth Routes --- */
app.post('/api/auth/register', async (req, res) => {
    try {
        const name = (req.body.name || '').trim();
        const email = (req.body.email || '').trim().toLowerCase();
        const phone = (req.body.phone || '').trim();
        const password = req.body.password || '';
        const skinPreference = req.body.skinPreference || 'Hydration & Glow';

        if (name.length < 2) return res.status(400).json({ ok: false, error: 'Please enter your full name.' });
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
        if (password.length < 8) return res.status(400).json({ ok: false, error: 'Password must be at least 8 characters.' });

        const passwordHash = await bcrypt.hash(password, 10);

        if (useMongo) {
            const exists = await UserModel.findOne({ email });
            if (exists) return res.status(409).json({ ok: false, error: 'An account with this email already exists.' });
            const created = await UserModel.create({ name, email, phone, skinPreference, role: 'member', passwordHash });
            return res.status(201).json({ ok: true, token: signToken(created), user: sanitizeUser(created) });
        }

        const store = readJsonStore();
        if (store.users.some(u => u.email === email)) {
            return res.status(409).json({ ok: false, error: 'An account with this email already exists.' });
        }
        const created = {
            id: 'usr_' + Date.now().toString(36),
            name,
            email,
            phone,
            role: 'member',
            skinPreference,
            ritualNotes: null,
            passwordHash,
            createdAt: new Date().toISOString()
        };
        store.users.push(created);
        writeJsonStore(store);
        return res.status(201).json({ ok: true, token: signToken(created), user: sanitizeUser(created) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Unable to create account right now.' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const email = (req.body.email || '').trim().toLowerCase();
        const password = req.body.password || '';
        if (!email || !password) return res.status(400).json({ ok: false, error: 'Email and password are required.' });

        let found = null;
        if (useMongo) {
            found = await UserModel.findOne({ email });
        } else {
            const store = readJsonStore();
            found = store.users.find(u => u.email === email) || null;
        }

        if (!found) return res.status(401).json({ ok: false, error: 'No account found for that email address.' });

        const valid = await bcrypt.compare(password, found.passwordHash);
        if (!valid) return res.status(401).json({ ok: false, error: 'Incorrect password. Please try again.' });

        return res.json({ ok: true, token: signToken(found), user: sanitizeUser(found) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Sign-in failed. Please try again.' });
    }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
    try {
        if (useMongo) {
            const u = await UserModel.findOne({ email: req.auth.email });
            if (!u) return res.status(404).json({ ok: false, error: 'Account not found.' });
            return res.json({ ok: true, user: sanitizeUser(u) });
        }
        const store = readJsonStore();
        const u = store.users.find(x => x.email === req.auth.email);
        if (!u) return res.status(404).json({ ok: false, error: 'Account not found.' });
        return res.json({ ok: true, user: sanitizeUser(u) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not load profile.' });
    }
});

app.patch('/api/auth/profile', authMiddleware, async (req, res) => {
    try {
        const name = (req.body.name || '').trim();
        const phone = req.body.phone !== undefined ? String(req.body.phone).trim() : undefined;
        const skinPreference = req.body.skinPreference;

        if (useMongo) {
            const updated = await UserModel.findOneAndUpdate(
                { email: req.auth.email },
                {
                    ...(name ? { name } : {}),
                    ...(phone !== undefined ? { phone } : {}),
                    ...(skinPreference ? { skinPreference } : {})
                },
                { new: true }
            );
            if (!updated) return res.status(404).json({ ok: false, error: 'Account not found.' });
            return res.json({ ok: true, user: sanitizeUser(updated) });
        }

        const store = readJsonStore();
        const idx = store.users.findIndex(u => u.email === req.auth.email);
        if (idx === -1) return res.status(404).json({ ok: false, error: 'Account not found.' });

        if (name) store.users[idx].name = name;
        if (phone !== undefined) store.users[idx].phone = phone;
        if (skinPreference) store.users[idx].skinPreference = skinPreference;
        writeJsonStore(store);

        return res.json({ ok: true, user: sanitizeUser(store.users[idx]) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not update profile.' });
    }
});

/* --- Skin & Climate Diagnostic Route --- */
app.post('/api/diagnostic', authMiddleware, async (req, res) => {
    try {
        const ritualNotes = {
            summary: String(req.body.summary || ''),
            amStep: String(req.body.amStep || ''),
            pmStep: String(req.body.pmStep || ''),
            recommendedService: String(req.body.recommendedService || ''),
            climateNote: String(req.body.climateNote || ''),
            updatedAt: new Date().toISOString()
        };

        if (useMongo) {
            const updated = await UserModel.findOneAndUpdate(
                { email: req.auth.email },
                { ritualNotes, ...(req.body.skinPreference ? { skinPreference: req.body.skinPreference } : {}) },
                { new: true }
            );
            if (!updated) return res.status(404).json({ ok: false, error: 'Account not found.' });
            return res.json({ ok: true, user: sanitizeUser(updated) });
        }

        const store = readJsonStore();
        const idx = store.users.findIndex(u => u.email === req.auth.email);
        if (idx === -1) return res.status(404).json({ ok: false, error: 'Account not found.' });
        store.users[idx].ritualNotes = ritualNotes;
        if (req.body.skinPreference) store.users[idx].skinPreference = req.body.skinPreference;
        writeJsonStore(store);
        return res.json({ ok: true, user: sanitizeUser(store.users[idx]) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not save diagnostic.' });
    }
});

/* --- Slot Availability & Booking Routes --- */
async function checkSlotState(date, specialist) {
    const d = new Date(date + 'T00:00:00');
    if (d.getDay() === 1) {
        return { blocked: true, reason: 'Park Street sanctuary rests on Mondays.', bookedTimes: [] };
    }

    if (useMongo) {
        const blocked = await BlockedDateModel.findOne({ date });
        if (blocked) {
            return { blocked: true, reason: blocked.reason, bookedTimes: [] };
        }
        const active = await BookingModel.find({
            date,
            specialist,
            status: { $in: ['Confirmed', 'Checked-In'] }
        }).select('time');
        return { blocked: false, reason: '', bookedTimes: active.map(b => b.time) };
    }

    const store = readJsonStore();
    const blocked = store.blockedDates.find(b => b.date === date);
    if (blocked) return { blocked: true, reason: blocked.reason, bookedTimes: [] };
    const bookedTimes = store.bookings
        .filter(b => b.date === date && b.specialist === specialist && (b.status === 'Confirmed' || b.status === 'Checked-In'))
        .map(b => b.time);
    return { blocked: false, reason: '', bookedTimes };
}

app.get('/api/bookings/availability', async (req, res) => {
    try {
        const date = String(req.query.date || '');
        const specialist = String(req.query.specialist || '');
        if (!date || !specialist) return res.status(400).json({ ok: false, error: 'Date and specialist are required.' });
        const state = await checkSlotState(date, specialist);
        return res.json(Object.assign({ ok: true }, state));
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not check availability.' });
    }
});

app.get('/api/bookings', authMiddleware, async (req, res) => {
    try {
        const email = req.auth.email;
        if (useMongo) {
            const list = await BookingModel.find({ email }).sort({ createdAt: -1 });
            return res.json({ ok: true, bookings: list.map(formatBooking) });
        }
        const store = readJsonStore();
        const bookings = store.bookings.filter(b => b.email === email).map(formatBooking);
        return res.json({ ok: true, bookings });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not load bookings.' });
    }
});

app.post('/api/bookings', async (req, res) => {
    try {
        const b = req.body || {};
        if (!b.guestName || !b.email || !b.phone || !b.date || !b.service || !b.time) {
            return res.status(400).json({ ok: false, error: 'Missing required booking fields.' });
        }

        const specialist = b.specialist || 'Ananya Sen (Lead Aesthetician)';
        const state = await checkSlotState(b.date, specialist);
        if (state.blocked) {
            return res.status(400).json({ ok: false, error: state.reason });
        }
        if (state.bookedTimes.includes(b.time)) {
            return res.status(409).json({ ok: false, error: `${b.time} with ${specialist} was just reserved. Please pick another time.` });
        }

        let appliedPassCode = '';
        const candidatePass = (b.passCode || '').trim().toUpperCase();
        if (candidatePass) {
            if (useMongo) {
                const pass = await PassModel.findOne({ code: candidatePass });
                if (!pass) return res.status(404).json({ ok: false, error: 'Ritual pass code not found.' });
                if (pass.kind === 'suite-pass') {
                    if (pass.creditsRemaining < 1) return res.status(400).json({ ok: false, error: 'No suite credits remaining on this pass.' });
                    pass.creditsRemaining -= 1;
                    await pass.save();
                } else {
                    if (pass.balanceInr < 500) return res.status(400).json({ ok: false, error: 'Insufficient gift card balance.' });
                    pass.balanceInr = Math.max(0, pass.balanceInr - 1500);
                    await pass.save();
                }
                appliedPassCode = pass.code;
            } else {
                const store = readJsonStore();
                const pass = store.passes.find(p => p.code === candidatePass);
                if (!pass) return res.status(404).json({ ok: false, error: 'Ritual pass code not found.' });
                if (pass.kind === 'suite-pass') {
                    if (pass.creditsRemaining < 1) return res.status(400).json({ ok: false, error: 'No suite credits remaining on this pass.' });
                    pass.creditsRemaining -= 1;
                } else {
                    if (pass.balanceInr < 500) return res.status(400).json({ ok: false, error: 'Insufficient gift card balance.' });
                    pass.balanceInr = Math.max(0, pass.balanceInr - 1500);
                }
                writeJsonStore(store);
                appliedPassCode = pass.code;
            }
        }

        const ref = 'ETH-' + Math.random().toString(36).slice(2, 7).toUpperCase();
        const record = {
            id: ref,
            ref,
            service: b.service,
            price: appliedPassCode ? `${b.price || '₹3,200'} (Pass ${appliedPassCode})` : (b.price || '₹3,200'),
            duration: b.duration || '60 min',
            specialist,
            date: b.date,
            time: b.time,
            guestName: String(b.guestName).trim(),
            email: String(b.email).trim().toLowerCase(),
            phone: String(b.phone).trim(),
            notes: String(b.notes || '').trim(),
            aftercareNote: '',
            passCodeApplied: appliedPassCode,
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };

        if (useMongo) {
            await BookingModel.create(record);
        } else {
            const store = readJsonStore();
            store.bookings.unshift(record);
            writeJsonStore(store);
        }

        return res.status(201).json({
            ok: true,
            booking: formatBooking(record),
            emailPreview: {
                to: record.email,
                subject: `Etherea Kolkata — Reservation Confirmed (${ref})`,
                body: `Dear ${record.guestName}, your ${record.service} with ${record.specialist} is confirmed for ${record.date} at ${record.time} at 123 Elegance Street, Park Street.`
            }
        });
    } catch (err) {
        if (err && err.code === 11000) {
            return res.status(409).json({ ok: false, error: 'That time slot was just taken. Please pick another slot.' });
        }
        return res.status(500).json({ ok: false, error: 'Could not save appointment.' });
    }
});

app.patch('/api/bookings/:id/reschedule', authMiddleware, async (req, res) => {
    try {
        const ref = req.params.id;
        const date = String(req.body.date || '');
        const time = String(req.body.time || '');
        const specialist = String(req.body.specialist || '');
        if (!date || !time) return res.status(400).json({ ok: false, error: 'New date and time are required.' });

        if (useMongo) {
            const existing = await BookingModel.findOne({ ref, email: req.auth.email });
            if (!existing) return res.status(404).json({ ok: false, error: 'Booking not found.' });
            const sp = specialist || existing.specialist;
            const state = await checkSlotState(date, sp);
            if (state.blocked) return res.status(400).json({ ok: false, error: state.reason });
            if (state.bookedTimes.includes(time) && !(existing.date === date && existing.time === time && existing.specialist === sp)) {
                return res.status(409).json({ ok: false, error: 'Selected slot is already booked.' });
            }
            existing.date = date;
            existing.time = time;
            existing.specialist = sp;
            existing.status = 'Confirmed';
            await existing.save();
            return res.json({ ok: true, booking: formatBooking(existing) });
        }

        const store = readJsonStore();
        const existing = store.bookings.find(b => b.id === ref && b.email === req.auth.email);
        if (!existing) return res.status(404).json({ ok: false, error: 'Booking not found.' });
        const sp = specialist || existing.specialist;
        const state = await checkSlotState(date, sp);
        if (state.blocked) return res.status(400).json({ ok: false, error: state.reason });
        if (state.bookedTimes.includes(time) && !(existing.date === date && existing.time === time && existing.specialist === sp)) {
            return res.status(409).json({ ok: false, error: 'Selected slot is already booked.' });
        }
        existing.date = date;
        existing.time = time;
        existing.specialist = sp;
        existing.status = 'Confirmed';
        writeJsonStore(store);
        return res.json({ ok: true, booking: formatBooking(existing) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not reschedule booking.' });
    }
});

app.patch('/api/bookings/:id/cancel', authMiddleware, async (req, res) => {
    try {
        const ref = req.params.id;
        if (useMongo) {
            const updated = await BookingModel.findOneAndUpdate(
                { ref, email: req.auth.email },
                { status: 'Cancelled' },
                { new: true }
            );
            if (!updated) return res.status(404).json({ ok: false, error: 'Booking not found.' });
            return res.json({ ok: true });
        }

        const store = readJsonStore();
        const item = store.bookings.find(b => b.id === ref && b.email === req.auth.email);
        if (!item) return res.status(404).json({ ok: false, error: 'Booking not found.' });
        item.status = 'Cancelled';
        writeJsonStore(store);
        return res.json({ ok: true });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not cancel booking.' });
    }
});

/* --- Apothecary Bag Orders --- */
app.get('/api/orders', authMiddleware, async (req, res) => {
    try {
        if (useMongo) {
            const list = await OrderModel.find({ email: req.auth.email }).sort({ createdAt: -1 });
            return res.json({ ok: true, orders: list });
        }
        const store = readJsonStore();
        return res.json({ ok: true, orders: store.orders.filter(o => o.email === req.auth.email) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not load orders.' });
    }
});

app.post('/api/orders', async (req, res) => {
    try {
        const body = req.body || {};
        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length || !body.guestName || !body.email) {
            return res.status(400).json({ ok: false, error: 'Cart items, name, and email are required.' });
        }
        const subtotal = items.reduce((s, it) => s + Number(it.price || 0) * Number(it.qty || 1), 0);
        let discount = 0;
        let passCodeApplied = '';

        const code = (body.passCode || '').trim().toUpperCase();
        if (code) {
            if (useMongo) {
                const pass = await PassModel.findOne({ code, kind: 'gift-card' });
                if (pass && pass.balanceInr > 0) {
                    discount = Math.min(subtotal, pass.balanceInr);
                    pass.balanceInr -= discount;
                    await pass.save();
                    passCodeApplied = pass.code;
                }
            } else {
                const store = readJsonStore();
                const pass = store.passes.find(p => p.code === code && p.kind === 'gift-card');
                if (pass && pass.balanceInr > 0) {
                    discount = Math.min(subtotal, pass.balanceInr);
                    pass.balanceInr -= discount;
                    writeJsonStore(store);
                    passCodeApplied = pass.code;
                }
            }
        }

        const order = {
            orderRef: 'ORD-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
            email: String(body.email).trim().toLowerCase(),
            guestName: String(body.guestName).trim(),
            phone: String(body.phone || '').trim(),
            address: String(body.address || 'Park Street Studio Pickup').trim(),
            items,
            subtotal,
            discount,
            total: Math.max(0, subtotal - discount),
            passCodeApplied,
            paymentMethod: String(body.paymentMethod || 'UPI / Studio Pay'),
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };

        if (useMongo) {
            await OrderModel.create(order);
        } else {
            const store = readJsonStore();
            store.orders.unshift(order);
            writeJsonStore(store);
        }
        return res.status(201).json({ ok: true, order });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not place order.' });
    }
});

/* --- Digital Ritual Passes & Gift Cards --- */
app.get('/api/passes', authMiddleware, async (req, res) => {
    try {
        if (useMongo) {
            const list = await PassModel.find({ ownerEmail: req.auth.email }).sort({ createdAt: -1 });
            return res.json({ ok: true, passes: list });
        }
        const store = readJsonStore();
        return res.json({ ok: true, passes: store.passes.filter(p => p.ownerEmail === req.auth.email) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not load passes.' });
    }
});

app.post('/api/passes/validate', async (req, res) => {
    try {
        const code = String(req.body.code || '').trim().toUpperCase();
        if (!code) return res.status(400).json({ ok: false, error: 'Enter a pass or gift code.' });

        let pass = null;
        if (useMongo) {
            pass = await PassModel.findOne({ code });
        } else {
            const store = readJsonStore();
            pass = store.passes.find(p => p.code === code) || null;
        }
        if (!pass) return res.status(404).json({ ok: false, error: 'Pass code not recognized.' });
        return res.json({ ok: true, pass });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not validate code.' });
    }
});

app.post('/api/passes/purchase', authMiddleware, async (req, res) => {
    try {
        const kind = req.body.kind === 'gift-card' ? 'gift-card' : 'suite-pass';
        const code = 'ETH-' + (kind === 'gift-card' ? 'GIFT-' : 'PASS-') + Math.random().toString(36).slice(2, 6).toUpperCase();
        const pass = {
            code,
            title: kind === 'gift-card' ? 'Etherea Digital Gift Card (₹3,000)' : '3-Visit Seasonal Barrier Pass',
            kind,
            totalCredits: kind === 'suite-pass' ? 3 : 0,
            creditsRemaining: kind === 'suite-pass' ? 3 : 0,
            balanceInr: kind === 'gift-card' ? 3000 : 0,
            ownerEmail: req.auth.email,
            recipientName: String(req.body.recipientName || req.auth.email).trim(),
            createdAt: new Date().toISOString()
        };

        if (useMongo) {
            await PassModel.create(pass);
        } else {
            const store = readJsonStore();
            store.passes.unshift(pass);
            writeJsonStore(store);
        }
        return res.status(201).json({ ok: true, pass });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Could not issue pass.' });
    }
});

/* --- Studio Reception Admin Console Routes --- */
app.get('/api/admin/bookings', authMiddleware, adminMiddleware, async (_req, res) => {
    try {
        if (useMongo) {
            const bookings = await BookingModel.find({}).sort({ date: 1, time: 1 });
            const blocks = await BlockedDateModel.find({}).sort({ date: 1 });
            return res.json({ ok: true, bookings: bookings.map(formatBooking), blockedDates: blocks });
        }
        const store = readJsonStore();
        return res.json({
            ok: true,
            bookings: store.bookings.map(formatBooking),
            blockedDates: store.blockedDates
        });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Failed to load studio schedule.' });
    }
});

app.patch('/api/admin/bookings/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const ref = req.params.id;
        const patch = {};
        if (req.body.status) patch.status = req.body.status;
        if (req.body.aftercareNote !== undefined) patch.aftercareNote = String(req.body.aftercareNote).trim();

        if (useMongo) {
            const updated = await BookingModel.findOneAndUpdate({ ref }, patch, { new: true });
            if (!updated) return res.status(404).json({ ok: false, error: 'Booking not found.' });
            return res.json({ ok: true, booking: formatBooking(updated) });
        }
        const store = readJsonStore();
        const item = store.bookings.find(b => b.id === ref);
        if (!item) return res.status(404).json({ ok: false, error: 'Booking not found.' });
        Object.assign(item, patch);
        writeJsonStore(store);
        return res.json({ ok: true, booking: formatBooking(item) });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Failed to update booking.' });
    }
});

app.post('/api/admin/blocks', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const date = String(req.body.date || '');
        const reason = String(req.body.reason || 'Studio Maintenance').trim();
        if (!date) return res.status(400).json({ ok: false, error: 'Date is required.' });

        if (useMongo) {
            const existing = await BlockedDateModel.findOne({ date });
            if (existing) {
                await BlockedDateModel.deleteOne({ date });
                return res.json({ ok: true, blocked: false });
            }
            await BlockedDateModel.create({ date, reason });
            return res.status(201).json({ ok: true, blocked: true });
        }
        const store = readJsonStore();
        const idx = store.blockedDates.findIndex(b => b.date === date);
        if (idx !== -1) {
            store.blockedDates.splice(idx, 1);
            writeJsonStore(store);
            return res.json({ ok: true, blocked: false });
        }
        store.blockedDates.push({ date, reason });
        writeJsonStore(store);
        return res.status(201).json({ ok: true, blocked: true });
    } catch (_) {
        return res.status(500).json({ ok: false, error: 'Failed to update studio closure.' });
    }
});

async function start() {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/etherea_haven';
    try {
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 1800 });
        useMongo = true;
        console.log('Etherea storage: MongoDB connected');
    } catch (_) {
        useMongo = false;
        console.log('Etherea storage: Local JSON store (data/etherea-store.json)');
    }

    await seedStudioAdmin();

    app.listen(PORT, () => {
        console.log(`Etherea Beauty Haven running at http://localhost:${PORT}`);
    });
}

start();
