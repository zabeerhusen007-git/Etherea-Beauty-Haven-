/**
 * Etherea Beauty Haven — Full-Stack Hybrid Auth, Bookings, Bag, Passes & Admin Client
 * Automatically uses Express + MongoDB REST APIs when served from Node,
 * and falls back cleanly to localStorage + Web Crypto SHA-256 when opened statically.
 */
(function (window) {
    'use strict';

    const USERS_KEY = 'etherea_users_v1';
    const SESSION_KEY = 'etherea_session_v1';
    const TOKEN_KEY = 'etherea_jwt_v1';
    const BOOKINGS_KEY = 'etherea_bookings_v1';
    const ORDERS_KEY = 'etherea_orders_v1';
    const PASSES_KEY = 'etherea_passes_v1';
    const BLOCKS_KEY = 'etherea_blocks_v1';
    const BAG_KEY = 'etherea_bag_v1';

    let backendAvailablePromise = null;

    function isBackendAvailable() {
        if (window.location.protocol === 'file:') {
            return Promise.resolve(false);
        }
        if (!backendAvailablePromise) {
            backendAvailablePromise = fetch('/api/health', { method: 'GET' })
                .then(res => res.ok)
                .catch(() => false);
        }
        return backendAvailablePromise;
    }

    function safeParse(json, fallback) {
        try {
            const parsed = JSON.parse(json);
            return parsed !== null && parsed !== undefined ? parsed : fallback;
        } catch (_) {
            return fallback;
        }
    }

    function getUsers() { return safeParse(localStorage.getItem(USERS_KEY), []); }
    function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
    function getSession() { return safeParse(localStorage.getItem(SESSION_KEY), null); }
    function getToken() { return localStorage.getItem(TOKEN_KEY) || ''; }

    function setSession(user, token) {
        const sessionData = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone || '',
            role: user.role || 'member',
            skinPreference: user.skinPreference || 'Hydration & Glow',
            ritualNotes: user.ritualNotes || null,
            signedInAt: new Date().toISOString()
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
        if (token) localStorage.setItem(TOKEN_KEY, token);
        return sessionData;
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(TOKEN_KEY);
    }

    function generateSalt() {
        if (window.crypto && window.crypto.getRandomValues) {
            const bytes = new Uint8Array(12);
            window.crypto.getRandomValues(bytes);
            return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        }
        return Math.random().toString(36).slice(2, 14);
    }

    async function hashPassword(password, salt) {
        const input = `${salt}:${password}`;
        if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
            const encoded = new TextEncoder().encode(input);
            const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
            return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, '0')).join('');
        }
        let hash = 2166136261;
        for (let i = 0; i < input.length; i++) {
            hash ^= input.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return 'fb_' + (hash >>> 0).toString(16);
    }

    /* --- Auth --- */
    async function registerUser({ name, email, phone, password, skinPreference }) {
        const cleanEmail = (email || '').trim().toLowerCase();
        const cleanName = (name || '').trim();
        const cleanPhone = (phone || '').trim();

        if (await isBackendAvailable()) {
            try {
                const res = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: cleanName, email: cleanEmail, phone: cleanPhone, password, skinPreference })
                });
                const data = await res.json();
                if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Registration failed.' };
                return { ok: true, user: setSession(data.user, data.token) };
            } catch (_) {
                return { ok: false, error: 'Unable to reach studio server.' };
            }
        }

        if (!cleanName || cleanName.length < 2) return { ok: false, error: 'Please enter your full name.' };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Please enter a valid email address.' };
        if (!password || password.length < 8) return { ok: false, error: 'Password must be at least 8 characters.' };

        const users = getUsers();
        if (users.some(u => u.email === cleanEmail)) {
            return { ok: false, error: 'An account with this email already exists.' };
        }
        const salt = generateSalt();
        const passwordHash = await hashPassword(password, salt);
        const newUser = {
            id: 'usr_' + Date.now().toString(36),
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            role: 'member',
            skinPreference: skinPreference || 'Hydration & Glow',
            ritualNotes: null,
            salt,
            passwordHash,
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        saveUsers(users);
        return { ok: true, user: setSession(newUser) };
    }

    async function loginUser({ email, password }) {
        const cleanEmail = (email || '').trim().toLowerCase();
        if (!cleanEmail || !password) return { ok: false, error: 'Please enter both email and password.' };

        if (await isBackendAvailable()) {
            try {
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: cleanEmail, password })
                });
                const data = await res.json();
                if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Sign-in failed.' };
                return { ok: true, user: setSession(data.user, data.token) };
            } catch (_) {
                return { ok: false, error: 'Unable to reach studio server.' };
            }
        }

        const users = getUsers();
        const user = users.find(u => u.email === cleanEmail);
        if (!user) return { ok: false, error: 'No account found for that email address.' };
        const candidateHash = await hashPassword(password, user.salt);
        if (candidateHash !== user.passwordHash) return { ok: false, error: 'Incorrect password. Please try again.' };
        return { ok: true, user: setSession(user) };
    }

    async function refreshProfile() {
        const session = getSession();
        if (!session) return null;
        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + getToken() } });
                const data = await res.json();
                if (res.ok && data.ok) return setSession(data.user);
            } catch (_) { /* ignore */ }
        }
        return session;
    }

    async function updateProfile({ name, phone, skinPreference }) {
        const session = getSession();
        if (!session) return { ok: false, error: 'Not signed in.' };

        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/auth/profile', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                    body: JSON.stringify({ name, phone, skinPreference })
                });
                const data = await res.json();
                if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Update failed.' };
                return { ok: true, user: setSession(data.user) };
            } catch (_) {
                return { ok: false, error: 'Unable to reach studio server.' };
            }
        }

        const users = getUsers();
        const idx = users.findIndex(u => u.id === session.id);
        if (idx !== -1) {
            users[idx].name = (name || users[idx].name).trim();
            users[idx].phone = (phone !== undefined ? phone : users[idx].phone).trim();
            users[idx].skinPreference = skinPreference || users[idx].skinPreference;
            saveUsers(users);
            return { ok: true, user: setSession(users[idx]) };
        }
        return { ok: false, error: 'Account record not found.' };
    }

    async function saveDiagnostic(prescription) {
        const session = getSession();
        if (!session) return { ok: false, error: 'Sign in to save prescription.' };

        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/diagnostic', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                    body: JSON.stringify(prescription)
                });
                const data = await res.json();
                if (res.ok && data.ok) return { ok: true, user: setSession(data.user) };
            } catch (_) { /* fallback below */ }
        }

        const users = getUsers();
        const idx = users.findIndex(u => u.email === session.email);
        const ritualNotes = Object.assign({}, prescription, { updatedAt: new Date().toISOString() });
        if (idx !== -1) {
            users[idx].ritualNotes = ritualNotes;
            saveUsers(users);
            return { ok: true, user: setSession(users[idx]) };
        }
        session.ritualNotes = ritualNotes;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return { ok: true, user: session };
    }

    /* --- Availability & Bookings --- */
    function getAllLocalBookings() { return safeParse(localStorage.getItem(BOOKINGS_KEY), []); }
    function getLocalBlocks() { return safeParse(localStorage.getItem(BLOCKS_KEY), []); }

    async function checkAvailability({ date, specialist }) {
        if (!date || !specialist) return { ok: true, blocked: false, bookedTimes: [], reason: '' };
        if (await isBackendAvailable()) {
            try {
                const q = new URLSearchParams({ date, specialist });
                const res = await fetch(`/api/bookings/availability?${q.toString()}`);
                const data = await res.json();
                if (res.ok && data.ok) return data;
            } catch (_) { /* fallback */ }
        }

        const d = new Date(date + 'T00:00:00');
        if (d.getDay() === 1) return { ok: true, blocked: true, reason: 'Park Street sanctuary rests on Mondays.', bookedTimes: [] };
        const blocked = getLocalBlocks().find(b => b.date === date);
        if (blocked) return { ok: true, blocked: true, reason: blocked.reason, bookedTimes: [] };
        const bookedTimes = getAllLocalBookings()
            .filter(b => b.date === date && b.specialist === specialist && (b.status === 'Confirmed' || b.status === 'Checked-In'))
            .map(b => b.time);
        return { ok: true, blocked: false, reason: '', bookedTimes };
    }

    async function getUserBookings(email) {
        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/bookings', { headers: { Authorization: 'Bearer ' + getToken() } });
                const data = await res.json();
                if (res.ok && data.ok) return data.bookings || [];
            } catch (_) { /* fallback */ }
        }
        const target = (email || '').trim().toLowerCase();
        if (!target) return [];
        return getAllLocalBookings().filter(b => (b.email || '').toLowerCase() === target);
    }

    async function addBooking(booking) {
        if (await isBackendAvailable()) {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(booking)
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
                return { ok: false, error: data.error || 'Could not confirm booking.' };
            }
            return { ok: true, booking: data.booking, emailPreview: data.emailPreview };
        }

        const avail = await checkAvailability({ date: booking.date, specialist: booking.specialist });
        if (avail.blocked) return { ok: false, error: avail.reason };
        if (avail.bookedTimes.includes(booking.time)) return { ok: false, error: 'Slot already reserved.' };

        const bookings = getAllLocalBookings();
        const record = {
            id: 'ETH-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
            service: booking.service,
            price: booking.price,
            duration: booking.duration,
            specialist: booking.specialist,
            date: booking.date,
            time: booking.time,
            guestName: booking.guestName,
            email: (booking.email || '').trim().toLowerCase(),
            phone: booking.phone,
            notes: booking.notes || '',
            aftercareNote: '',
            passCodeApplied: booking.passCode || '',
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };
        bookings.unshift(record);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
        return { ok: true, booking: record };
    }

    async function rescheduleBooking(bookingId, { date, time, specialist }) {
        if ((await isBackendAvailable()) && getToken()) {
            const res = await fetch(`/api/bookings/${encodeURIComponent(bookingId)}/reschedule`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                body: JSON.stringify({ date, time, specialist })
            });
            const data = await res.json();
            return res.ok && data.ok ? { ok: true, booking: data.booking } : { ok: false, error: data.error || 'Reschedule failed.' };
        }
        const bookings = getAllLocalBookings();
        const idx = bookings.findIndex(b => b.id === bookingId);
        if (idx === -1) return { ok: false, error: 'Booking not found.' };
        bookings[idx].date = date;
        bookings[idx].time = time;
        if (specialist) bookings[idx].specialist = specialist;
        bookings[idx].status = 'Confirmed';
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
        return { ok: true, booking: bookings[idx] };
    }

    async function cancelBooking(bookingId) {
        if ((await isBackendAvailable()) && getToken()) {
            try {
                await fetch(`/api/bookings/${encodeURIComponent(bookingId)}/cancel`, {
                    method: 'PATCH',
                    headers: { Authorization: 'Bearer ' + getToken() }
                });
                return;
            } catch (_) { /* fallback */ }
        }
        const bookings = getAllLocalBookings().map(b =>
            b.id === bookingId ? Object.assign({}, b, { status: 'Cancelled' }) : b
        );
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    }

    /* --- Apothecary Bag & Orders --- */
    function getBag() { return safeParse(localStorage.getItem(BAG_KEY), []); }
    function saveBag(items) { localStorage.setItem(BAG_KEY, JSON.stringify(items)); }
    function clearBag() { localStorage.removeItem(BAG_KEY); }

    async function createOrder(orderPayload) {
        if (await isBackendAvailable()) {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderPayload)
            });
            const data = await res.json();
            if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Order failed.' };
            clearBag();
            return { ok: true, order: data.order };
        }

        const orders = safeParse(localStorage.getItem(ORDERS_KEY), []);
        const subtotal = (orderPayload.items || []).reduce((s, i) => s + Number(i.price) * Number(i.qty || 1), 0);
        const order = {
            orderRef: 'ORD-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
            email: (orderPayload.email || '').trim().toLowerCase(),
            guestName: orderPayload.guestName,
            phone: orderPayload.phone || '',
            address: orderPayload.address || 'Park Street Studio Pickup',
            items: orderPayload.items,
            subtotal,
            discount: 0,
            total: subtotal,
            paymentMethod: orderPayload.paymentMethod || 'UPI / Studio Pay',
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };
        orders.unshift(order);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        clearBag();
        return { ok: true, order };
    }

    async function getUserOrders(email) {
        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/orders', { headers: { Authorization: 'Bearer ' + getToken() } });
                const data = await res.json();
                if (res.ok && data.ok) return data.orders || [];
            } catch (_) { /* fallback */ }
        }
        const target = (email || '').trim().toLowerCase();
        return safeParse(localStorage.getItem(ORDERS_KEY), []).filter(o => o.email === target);
    }

    /* --- Passes & Gift Cards --- */
    async function validatePass(code) {
        if (await isBackendAvailable()) {
            try {
                const res = await fetch('/api/passes/validate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code })
                });
                const data = await res.json();
                return res.ok && data.ok ? { ok: true, pass: data.pass } : { ok: false, error: data.error || 'Invalid code.' };
            } catch (_) { /* fallback */ }
        }
        const clean = String(code || '').trim().toUpperCase();
        const found = safeParse(localStorage.getItem(PASSES_KEY), []).find(p => p.code === clean);
        return found ? { ok: true, pass: found } : { ok: false, error: 'Pass code not found.' };
    }

    async function purchasePass({ kind, recipientName }) {
        if ((await isBackendAvailable()) && getToken()) {
            const res = await fetch('/api/passes/purchase', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                body: JSON.stringify({ kind, recipientName })
            });
            const data = await res.json();
            return res.ok && data.ok ? { ok: true, pass: data.pass } : { ok: false, error: data.error || 'Could not issue pass.' };
        }
        const session = getSession();
        if (!session) return { ok: false, error: 'Sign in required.' };
        const passes = safeParse(localStorage.getItem(PASSES_KEY), []);
        const pass = {
            code: 'ETH-' + (kind === 'gift-card' ? 'GIFT-' : 'PASS-') + Math.random().toString(36).slice(2, 6).toUpperCase(),
            title: kind === 'gift-card' ? 'Etherea Digital Gift Card (₹3,000)' : '3-Visit Seasonal Barrier Pass',
            kind,
            totalCredits: kind === 'suite-pass' ? 3 : 0,
            creditsRemaining: kind === 'suite-pass' ? 3 : 0,
            balanceInr: kind === 'gift-card' ? 3000 : 0,
            ownerEmail: session.email,
            recipientName: recipientName || session.name
        };
        passes.unshift(pass);
        localStorage.setItem(PASSES_KEY, JSON.stringify(passes));
        return { ok: true, pass };
    }

    async function getUserPasses(email) {
        if ((await isBackendAvailable()) && getToken()) {
            try {
                const res = await fetch('/api/passes', { headers: { Authorization: 'Bearer ' + getToken() } });
                const data = await res.json();
                if (res.ok && data.ok) return data.passes || [];
            } catch (_) { /* fallback */ }
        }
        const target = (email || '').trim().toLowerCase();
        return safeParse(localStorage.getItem(PASSES_KEY), []).filter(p => p.ownerEmail === target);
    }

    /* --- Studio Reception Admin --- */
    async function getAdminBookings() {
        if ((await isBackendAvailable()) && getToken()) {
            const res = await fetch('/api/admin/bookings', { headers: { Authorization: 'Bearer ' + getToken() } });
            const data = await res.json();
            return res.ok && data.ok ? data : { ok: false, error: data.error || 'Access denied.' };
        }
        return { ok: true, bookings: getAllLocalBookings(), blockedDates: getLocalBlocks() };
    }

    async function updateAdminBooking(id, patch) {
        if ((await isBackendAvailable()) && getToken()) {
            const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                body: JSON.stringify(patch)
            });
            return res.json();
        }
        const bookings = getAllLocalBookings().map(b => (b.id === id ? Object.assign({}, b, patch) : b));
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
        return { ok: true };
    }

    async function toggleBlockedDate(date, reason) {
        if ((await isBackendAvailable()) && getToken()) {
            const res = await fetch('/api/admin/blocks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
                body: JSON.stringify({ date, reason })
            });
            return res.json();
        }
        const list = getLocalBlocks();
        const idx = list.findIndex(x => x.date === date);
        if (idx !== -1) list.splice(idx, 1);
        else list.push({ date, reason });
        localStorage.setItem(BLOCKS_KEY, JSON.stringify(list));
        return { ok: true };
    }

    /* --- Calendar Export & Header Sync --- */
    function downloadCalendarInvite(booking) {
        if (!booking || !booking.date || !booking.time) return;
        const [year, month, day] = booking.date.split('-').map(Number);
        const match = booking.time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
        let hour = match ? parseInt(match[1], 10) : 11;
        const minute = match ? parseInt(match[2], 10) : 0;
        const period = match ? match[3].toUpperCase() : 'AM';
        if (period === 'PM' && hour !== 12) hour += 12;
        if (period === 'AM' && hour === 12) hour = 0;

        const pad = n => String(n).padStart(2, '0');
        const durationMin = parseInt(booking.duration, 10) || 60;
        const startDate = new Date(year, month - 1, day, hour, minute, 0);
        const endDate = new Date(startDate.getTime() + durationMin * 60000);
        const formatICS = d =>
            `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

        const icsLines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Etherea Beauty Haven//Kolkata//EN',
            'BEGIN:VEVENT',
            `UID:${booking.id}@ethereabeauty.in`,
            `DTSTAMP:${formatICS(new Date())}`,
            `DTSTART;TZID=Asia/Kolkata:${formatICS(startDate)}`,
            `DTEND;TZID=Asia/Kolkata:${formatICS(endDate)}`,
            `SUMMARY:Etherea Beauty — ${booking.service}`,
            `DESCRIPTION:Appointment with ${booking.specialist}. Reference: ${booking.id}.`,
            'LOCATION:123 Elegance Street, Park Street Area, Kolkata 700016',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Etherea-${booking.id}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function syncHeaderAuth() {
        const session = getSession();
        const accountLinks = document.querySelectorAll('[data-auth-link]');
        accountLinks.forEach(el => {
            if (session) {
                const firstName = session.name.split(' ')[0];
                el.textContent = session.role === 'admin' ? 'Studio Admin' : firstName;
                el.setAttribute('href', session.role === 'admin' ? 'admin.html' : 'account.html');
                el.setAttribute('title', `Signed in as ${session.email}`);
            } else {
                el.textContent = el.getAttribute('data-guest-label') || 'Sign In';
                el.setAttribute('href', 'login.html');
            }
        });
    }

    function attachPillGlider(container, btnSelector) {
        if (!container) return null;
        const glider = document.createElement('span');
        glider.className = 'pill-glider';
        glider.setAttribute('aria-hidden', 'true');
        container.classList.add('has-glider');
        container.prepend(glider);

        function syncGlider(immediate) {
            const active = container.querySelector(`${btnSelector}.is-active`);
            if (!active) {
                glider.style.opacity = '0';
                return;
            }
            if (immediate) glider.style.transition = 'none';
            glider.style.opacity = '1';
            glider.style.width = `${active.offsetWidth}px`;
            glider.style.height = `${active.offsetHeight}px`;
            glider.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
            if (immediate) {
                glider.getBoundingClientRect();
                glider.style.transition = '';
            }
        }

        requestAnimationFrame(() => syncGlider(true));
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => syncGlider(true)).catch(() => null);
        }
        window.addEventListener('resize', () => syncGlider(true), { passive: true });
        return { sync: () => syncGlider(false) };
    }

    window.EthereaUI = {
        attachPillGlider
    };

    window.EthereaAuth = {
        getSession,
        clearSession,
        refreshProfile,
        registerUser,
        loginUser,
        updateProfile,
        saveDiagnostic,
        checkAvailability,
        getUserBookings,
        addBooking,
        rescheduleBooking,
        cancelBooking,
        getBag,
        saveBag,
        clearBag,
        createOrder,
        getUserOrders,
        validatePass,
        purchasePass,
        getUserPasses,
        getAdminBookings,
        updateAdminBooking,
        toggleBlockedDate,
        downloadCalendarInvite,
        syncHeaderAuth
    };
})(window);
