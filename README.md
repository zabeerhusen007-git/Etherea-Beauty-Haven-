# Etherea Beauty Haven

A full-stack luxury skincare, hair, nail, and holistic body sanctuary web application built for **Etherea Beauty Haven** (Park Street, Kolkata) — combining a kinetic editorial frontend, interactive Web physics and GPU motion effects, real-time appointment slot locking, an apothecary checkout experience, and a studio reception console.

---

## Key Features

### Editorial Frontend & Interactive Motion
- **Kinetic Storytelling Choreography**: Coordinated entry curtain reveal, staggered headline typography, continuous scroll-driven `WHY → SERVICES` sticky transition, word-by-word scroll illumination (`.kinetic-prose`), staggered card reveals, floating step deck, and rotating floral SVG accents.
- **Atelier Photo Trail (`trail.html` & Inline Lookbook Band)**: A 60fps GPU-composited photo-trail engine using pre-allocated pooled frames (`translate3d` + `opacity`) across **18 high-resolution studio stills**, with customizable collection filters (`All`, `Apothecary`, `Suites`), drop spacing (`Tight`, `Balanced`, `Airy`), fade duration (`Brisk`, `Linger`, `Echo`), frame borders (`Clean`, `Mat Frame`), and sliding pill gliders.
- **Physics Pull-Cord Evening Dark Mode**: A realistic high-DPI SVG luminaire pull cord (`js/etherea-cord.js`) mounted at the top-right corner with 6-node Verlet spring physics and scroll inertia. Pulling or clicking the weighted finial cross-fades all surfaces, headings, SVGs, and hero lighting into a warm candlelit Dark Mode (`1.15s` `ease-out`) persisted via `localStorage`.
- **Service Modal with Before/After Hydration Slider**: Interactive drag comparison slider inside `#service-modal` paired with linked Home Apothecary essentials.
- **PWA & Cross-Page Polish**: `manifest.json`, offline shell caching via service worker (`sw.js`), CSS `@view-transition`, and zero external JS library dependencies.

### Full-Stack Booking, Apothecary & Diagnostics
- **Real-Time Slot Availability & Double-Booking Lock**: Checks studio closures (automatic Monday closure + admin-blocked dates) and existing confirmed appointments per aesthetician/date; enforces uniqueness via MongoDB partial unique indexing (`409` conflict guard on concurrent bookings) and generates downloadable `.ics` calendar invites plus confirmation email previews.
- **Home Apothecary & Slide-Over Bag Checkout**: Segmented toggle between **Studio Rituals** and **Home Apothecary** botanical formulations with quantity controls, gift-card redemption, and persistent order tracking (`POST /api/orders`).
- **3-Step Climate & Skin Barrier Diagnostic**: Pairs live Kolkata telemetry (Open-Meteo temperature/humidity/UV) with a 3-step skin & climate questionnaire, recommending an in-studio ritual and apothecary regimen and saving the AM/PM prescription to the member profile (`POST /api/diagnostic`).
- **Member Sanctuary (`account.html`)**: Manage upcoming bookings, perform one-click live slot rescheduling, cancel reservations, view aesthetician **Aftercare Notes**, inspect saved diagnostic prescriptions, track apothecary orders, and issue or review **Suite Passes & Gift Cards**.
- **Studio Reception Console (`admin.html`)**: Role-protected dashboard (`role: 'admin'`) showing confirmed/checked-in/completed/blocked KPIs, status filters, inline booking status & aftercare note updates (synced immediately to member accounts), and custom studio holiday/closure blocking.
- **Automatic Storage Fallback**: Connects to MongoDB (`etherea_haven`) via Mongoose and automatically falls back to a local JSON store (`data/etherea-store.json`) if MongoDB is unavailable.

---

## Tech Stack

- **Frontend**: HTML5, CSS3 (`Plus Jakarta Sans` + `Playfair Display`), Vanilla ES6+ JavaScript (Web Physics, `requestAnimationFrame`, Pointer/Touch events, Service Worker)
- **Backend**: Node.js, Express (`^4.21.2`)
- **Database & Auth**: MongoDB + Mongoose (`^8.9.5`), JSON Web Tokens (`jsonwebtoken ^9.0.2`), password hashing (`bcryptjs ^2.4.3`)

---

## Project Structure

```text
├── index.html               # Main studio landing page, modals, drawers & inline Photo Trail band
├── trail.html               # Full-viewport interactive Atelier Photo Trail studio
├── account.html             # Member Sanctuary (bookings, reschedule, diagnostic, orders, passes)
├── admin.html               # Reception & Aesthetician Console (schedule, aftercare, date blocks)
├── login.html / register.html
├── server.js                # Express REST API server + MongoDB/JSON fallback + startup seeding
├── manifest.json / sw.js    # PWA manifest and Service Worker cache shell
├── css/
│   └── etherea.css          # Design tokens, dark mode, kinetic motion, modals, cord & trail UI
├── js/
│   ├── etherea-main.js      # Page choreography, weather telemetry, diagnostic, bag & booking flows
│   ├── etherea-auth.js      # Hybrid REST + localStorage auth/store client & shared UI gliders
│   ├── etherea-trail.js     # 60fps pooled GPU Photo Trail controller
│   └── etherea-cord.js      # Verlet-spring SVG pull cord & Dark Mode persistence
├── models/                  # Mongoose schemas (User, Booking, Order, Pass, BlockedDate)
└── images/                  # Studio photography, bespoke still-life trails & service icons
```

---

## Local Setup & Running

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017/etherea_haven` *(optional — if MongoDB is not running, the server automatically uses `data/etherea-store.json`)*

### Start the Application
```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

### Optional Environment Variables
- `PORT` — server port (default: `3000`)
- `MONGODB_URI` — MongoDB connection string (default: `mongodb://127.0.0.1:27017/etherea_haven`)
- `JWT_SECRET` — secret used to sign 7-day member/admin JWT tokens

---

## Seeded Demo Credentials & Gift Credit

For testing the reception console and pass redemption flow locally:
- **Studio Reception Admin (`admin.html` / `login.html`)**:
  - Email: `studio@ethereabeauty.in`
  - Password: `EthereaStudio2026!`
- **Redeemable Gift Card Code**: `ETH-CALM-3000` (`₹1,500` initial balance; usable on bookings and apothecary bag checkout)

---

## API Endpoints Overview

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server & active storage engine (`mongodb` / `json`) |
| `POST` | `/api/auth/register` / `/login` | Public | Member registration and JWT authentication |
| `GET` / `PATCH` | `/api/auth/me` / `/api/auth/profile` | Auth | Load or update member profile |
| `POST` | `/api/diagnostic` | Auth | Save 3-step skin & climate prescription to profile |
| `GET` | `/api/bookings/availability` | Public | Check Monday/admin closures & booked time slots |
| `GET` / `POST` | `/api/bookings` | Auth / Public | List member bookings; create booking with slot lock |
| `PATCH` | `/api/bookings/:id/reschedule` / `cancel` | Auth | Live reschedule or cancel reservation |
| `GET` / `POST` | `/api/orders` | Auth / Public | List member orders; place Apothecary bag order |
| `GET` / `POST` | `/api/passes` / `/validate` / `/purchase` | Auth / Public | Manage, validate, and purchase Ritual Passes & Gift Cards |
| `GET` / `PATCH` | `/api/admin/bookings` (`/:id`) | Admin | View all studio bookings; update status & aftercare notes |
| `POST` | `/api/admin/blocks` | Admin | Toggle studio closure / holiday date blocks |
