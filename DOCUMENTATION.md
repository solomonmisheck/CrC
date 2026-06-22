# Church Management System — Full Build Documentation

This document records **every step undertaken**, **every command used**, and
**the purpose of each**, to build a Church Management System on the **MERN**
stack (MongoDB, Express, React, Node.js). It is written so a new developer can
reproduce the entire project from an empty folder.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Prerequisites & Environment Verification](#2-prerequisites--environment-verification)
3. [Modules Included (Why Each Matters to a Modern Church)](#3-modules-included)
4. [Backend Build — Step by Step](#4-backend-build--step-by-step)
5. [Data Models (Schema Reference)](#5-data-models-schema-reference)
6. [Authentication & Role-Based Access Control](#6-authentication--role-based-access-control)
7. [The Generic CRUD Engine](#7-the-generic-crud-engine)
8. [REST API Reference](#8-rest-api-reference)
9. [Frontend Build — Step by Step](#9-frontend-build--step-by-step)
10. [Running, Seeding & Verifying](#10-running-seeding--verifying)
11. [Command Reference (Every Command & Its Purpose)](#11-command-reference)
12. [Deployment Notes](#12-deployment-notes)
13. [Security Checklist & Roadmap](#13-security-checklist--roadmap)

---

## 1. Architecture Overview

```
┌──────────────────────┐        HTTP/JSON        ┌──────────────────────┐
│   React SPA (Vite)   │  ───────────────────▶   │  Express REST API    │
│   localhost:5173     │   Authorization: JWT    │  localhost:5000      │
│                      │  ◀───────────────────   │                      │
│  - AuthContext       │                         │  - JWT auth + RBAC   │
│  - Axios client      │                         │  - 12 resource APIs  │
│  - Generic CRUD UI   │                         │  - Dashboard agg.    │
└──────────────────────┘                         └──────────┬───────────┘
                                                            │ Mongoose
                                                            ▼
                                                  ┌──────────────────────┐
                                                  │  MongoDB              │
                                                  │  church_management    │
                                                  └──────────────────────┘
```

- **Client and server are two independent npm projects** (`client/` and
  `server/`). In development the Vite dev server proxies `/api/*` to Express,
  so there are no CORS issues and the frontend code calls relative URLs.
- **Stateless authentication**: the server issues a JWT on login; the client
  stores it in `localStorage` and sends it on every request via an Axios
  interceptor.

---

## 2. Prerequisites & Environment Verification

**Command used:**

```bash
node --version     # → v25.8.2  | Confirms Node.js (the "N" in MERN) is installed
npm --version      # → 11.11.1  | Confirms the Node package manager is available
mongod --version   # → v7.0.31  | Confirms the MongoDB database server is installed
pgrep -x mongod    # Confirms the MongoDB daemon is actually running
```

**Purpose:** before writing any code we verify the three runtime dependencies
of a MERN app exist — the Node.js runtime, the npm package manager, and the
MongoDB server. Minimum recommended versions: Node ≥ 18, MongoDB ≥ 6.

If MongoDB is **not** running, start it with one of:

```bash
sudo systemctl start mongod      # Linux (systemd service)
brew services start mongodb-community   # macOS (Homebrew)
```

---

## 3. Modules Included

These are the modules that apply to **modern, technology-enabled churches**.
Each maps to a Mongoose model, a REST resource, and a UI page.

| Module | Purpose for a modern church |
|--------|------------------------------|
| **Members** | Single source of truth for everyone connected to the church; tracks the visitor → regular → member lifecycle, baptism, contact details. |
| **Families / Households** | Group members for pastoral visits and combined giving statements. |
| **Groups & Ministries** | Manage small groups, departments, choirs, cell groups, classes and their leaders/meeting schedules. |
| **Events & Calendar** | Schedule services, conferences, youth nights and outreach; supports recurrence and registration. |
| **Attendance** | Track service/event attendance both per-member and as aggregate counts (adults/youth/children/visitors) for growth analytics. |
| **Giving & Finance** | Record tithes, offerings and designated funds across cash, card, bank and **mobile money** / online channels. |
| **Sermons & Media** | A searchable library of messages with audio, video and notes — the church's digital content hub. |
| **Prayer Requests** | Capture needs, categorise them, mark private/anonymous, and assign pastoral follow-up. |
| **Announcements** | Church-wide or targeted communication, with priority and multi-channel (app/email/SMS) intent. |
| **Volunteer Scheduling** | Roster serving teams (ushers, worship, media, hospitality) and track confirmations. |
| **Children's Check-in** | Secure check-in/out with a guardian **security code** and allergy notes — a child-safety essential. |
| **Dashboard & Analytics** | Real-time KPIs: membership growth, attendance trend, and giving by fund. |

---

## 4. Backend Build — Step by Step

### 4.1 Create the project folders

```bash
mkdir -p server/{config,models,controllers,routes,middleware,utils,seed}
```
**Purpose:** establish a clean separation of concerns — configuration, data
models, request handlers (controllers), URL routing, cross-cutting middleware,
reusable utilities, and the database seeder.

> In this build the files were authored directly, but the equivalent manual
> bootstrap commands are documented here for reproducibility.

### 4.2 Initialise the Node project

```bash
cd server
npm init -y
```
**Purpose:** `npm init -y` creates `package.json` with default values — the
manifest that lists scripts and dependencies. We then set `"type": "module"`
so the project uses modern **ES Modules** (`import`/`export`).

### 4.3 Install backend dependencies

```bash
npm install express mongoose dotenv cors morgan bcryptjs jsonwebtoken express-async-handler
```
| Package | Purpose |
|---------|---------|
| `express` | Web framework — routing, middleware, HTTP server |
| `mongoose` | ODM for MongoDB — schemas, models, validation, queries |
| `dotenv` | Loads environment variables from a `.env` file |
| `cors` | Allows the React dev server (different origin) to call the API |
| `morgan` | HTTP request logger for development |
| `bcryptjs` | Hashes passwords securely (salted) |
| `jsonwebtoken` | Creates/verifies JWTs for stateless authentication |
| `express-async-handler` | Wraps async route handlers so thrown errors reach the error middleware without `try/catch` everywhere |

```bash
npm install --save-dev nodemon
```
**Purpose:** `nodemon` restarts the server automatically on file changes during
development.

### 4.4 npm scripts (in `server/package.json`)

```json
"scripts": {
  "start": "node server.js",     // production start
  "dev":   "nodemon server.js",  // dev with auto-reload
  "seed":  "node seed/seed.js"   // populate demo data
}
```

### 4.5 Environment configuration

`server/.env.example` is committed as a template; each developer copies it:

```bash
cp .env.example .env
```
**Purpose:** keep secrets (DB URI, JWT secret) out of source control. Key vars:
`PORT`, `NODE_ENV`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`.

### 4.6 Database connection — `config/db.js`

Uses `mongoose.connect(process.env.MONGO_URI)` and exits the process on failure
so the app never runs in a half-connected state.

### 4.7 Express entry point — `server.js`

Responsibilities, in order:
1. `dotenv.config()` — load env vars.
2. `connectDB()` — open the MongoDB connection.
3. Global middleware: `cors`, `express.json()` (parse JSON bodies),
   `express.urlencoded`, and `morgan` in development.
4. A `/api/health` route for uptime checks.
5. Mount all 13 routers under `/api/*`.
6. `notFound` + `errorHandler` middleware **last**, so they catch everything.

### 4.8 Middleware

- `middleware/errorMiddleware.js` — `notFound` (404 for unknown routes) and a
  central `errorHandler` that returns consistent JSON and hides stack traces in
  production.
- `middleware/authMiddleware.js` — `protect` (verifies the Bearer JWT, loads
  the user) and `authorize(...roles)` (role gate). See §6.

### 4.9 Models, utilities, controllers, routes

See §5 (models), §7 (the CRUD engine), and §8 (API). Twelve models, two custom
controllers (auth + dashboard), and thirteen routers were created.

---

## 5. Data Models (Schema Reference)

All models live in `server/models/` and use `{ timestamps: true }` to record
`createdAt` / `updatedAt` automatically.

| Model | Key Fields |
|-------|-----------|
| **User** | name, email (unique), password (hashed, `select:false`), `role` (admin/pastor/staff/finance/leader/member), member ref |
| **Member** | firstName, lastName, contact, gender, DOB, maritalStatus, address, membershipStatus, joinDate, baptized, family, groups[], notes, tags[] |
| **Family** | name, headOfHousehold, members[], address, homePhone |
| **Group** | name, type (ministry/small_group/…), leader, members[], meetingDay/Time, location, isActive |
| **Event** | title, category, start/endDate, location, organizer, group, recurrence, registeredMembers[], capacity |
| **Attendance** | event/serviceName, date, presentMembers[], counts{adults,youth,children,visitors}, totalCount (auto), recordedBy |
| **Donation** | donor/donorName, amount, currency, fund, method, date, reference, recordedBy |
| **Sermon** | title, speaker, series, scripture, audio/video/notes URLs, tags, views |
| **PrayerRequest** | requestedBy/requesterName, title, details, category, isAnonymous, isPrivate, status, prayerCount, assignedTo |
| **Announcement** | title, body, audience, group, priority, publish/expiry dates, channels[], author |
| **Volunteer** | member, role, team, event, serviceDate, status, assignedBy |
| **ChildCheckin** | child, guardian, classroom, **securityCode**, check-in/out times, allergies, status |

**Notable model logic**
- `User` hashes the password in a `pre('save')` hook and exposes
  `matchPassword()` for login comparison.
- `Member` defines a virtual `fullName`.
- `Attendance` computes `totalCount` in a `pre('save')` hook.

---

## 6. Authentication & Role-Based Access Control

**Flow**
1. `POST /api/auth/login` verifies credentials (`bcrypt.compare`) and returns a
   signed JWT (`utils/generateToken.js`).
2. The client sends `Authorization: Bearer <token>` on every request.
3. `protect` verifies the token, loads `req.user` (minus password).
4. `authorize('admin','pastor', …)` restricts write operations per module.

**Roles:** `admin`, `pastor`, `staff`, `finance`, `leader`, `member`.

**Example policy** — finance is sensitive, so only `admin`, `pastor`, and
`finance` can create/edit/delete donations, while any logged-in user can read:

```js
buildCrudRouter(Donation, { writeRoles: ['admin', 'pastor', 'finance'] });
```

---

## 7. The Generic CRUD Engine

Eleven of the twelve modules are standard "list / get / create / update /
delete" resources. Rather than copy near-identical code twelve times, the build
uses two small reusable utilities:

- **`utils/crudFactory.js`** — `createCrudController(Model, { populate, searchFields })`
  returns `list`, `getOne`, `create`, `update`, `remove` handlers. `list`
  supports `?search=`, pagination (`?page=&limit=`), sorting, and pass-through
  field filters (e.g. `?fund=tithe`).
- **`utils/crudRouter.js`** — `buildCrudRouter(Model, { populate, searchFields, writeRoles })`
  wires those handlers to REST routes, applies `protect` to all of them, and
  `authorize(writeRoles)` to the mutating ones.

A whole module's routing then becomes a few lines, e.g. `routes/memberRoutes.js`:

```js
export default buildCrudRouter(Member, {
  populate: ['family', 'groups'],
  searchFields: ['firstName', 'lastName', 'email', 'phone'],
});
```

**Why this matters:** less code, uniform behaviour (search/pagination/RBAC) on
every endpoint, and adding a new module is a five-minute job.

---

## 8. REST API Reference

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | `/auth/register` | Public | Create a user account |
| POST | `/auth/login` | Public | Authenticate, returns JWT |
| GET | `/auth/profile` | Private | Current user profile |

### Dashboard
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| GET | `/dashboard/stats` | Private | Aggregated KPIs & charts data |

### Resource modules (identical REST shape for each)
`members`, `families`, `groups`, `events`, `attendance`, `donations`,
`sermons`, `prayers`, `announcements`, `volunteers`, `child-checkin`

| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| GET | `/<module>?search=&page=&limit=` | Private | List/search (paginated) |
| GET | `/<module>/:id` | Private | Get one |
| POST | `/<module>` | Write roles | Create |
| PUT | `/<module>/:id` | Write roles | Update |
| DELETE | `/<module>/:id` | Write roles | Delete |

**Example requests**

```bash
# Log in and capture the token
curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@church.org","password":"admin123"}'

# List members (authenticated)
curl -s http://localhost:5000/api/members \
  -H "Authorization: Bearer <TOKEN>"

# Record a donation
curl -s -X POST http://localhost:5000/api/donations \
  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" \
  -d '{"donorName":"Visitor","amount":100,"fund":"offering","method":"cash","date":"2026-06-22"}'
```

---

## 9. Frontend Build — Step by Step

### 9.1 Initialise the React project

The canonical Vite scaffold command is:

```bash
npm create vite@latest client -- --template react
```
**Purpose:** scaffolds a React + Vite single-page app. Vite gives an
instant-start dev server and a fast production build. In this build the files
were authored directly with the same structure the template produces.

### 9.2 Install frontend dependencies

```bash
cd client
npm install
npm install axios react-router-dom recharts
```
| Package | Purpose |
|---------|---------|
| `react`, `react-dom` | The UI library |
| `react-router-dom` | Client-side routing (Dashboard + module pages) |
| `axios` | HTTP client with interceptors (attaches the JWT) |
| `recharts` | Charts for the dashboard (bar + pie) |
| `vite`, `@vitejs/plugin-react` | Build tool & React fast-refresh (dev deps) |

### 9.3 Dev proxy — `vite.config.js`

Proxies `/api` → `http://localhost:5000` so the SPA calls relative URLs and
avoids CORS during development.

### 9.4 Application structure

| File | Responsibility |
|------|----------------|
| `src/main.jsx` | Mounts React, wraps app in `BrowserRouter` + `AuthProvider` |
| `src/api/client.js` | Axios instance; request interceptor adds `Bearer` token; 401 clears session |
| `src/context/AuthContext.jsx` | `login`/`logout`, persists user+token in `localStorage` |
| `src/components/ProtectedRoute.jsx` | Redirects unauthenticated users to `/login` |
| `src/components/Layout.jsx` | Sidebar navigation + top bar shell |
| `src/components/Modal.jsx` | Reusable dialog |
| `src/components/ResourceForm.jsx` | Renders a form from field config (handles text/date/select/checkbox and nested keys like `counts.adults`) |
| `src/config/modules.js` | **Declarative** definition of every module's table columns and form fields |
| `src/pages/Login.jsx` | Login screen |
| `src/pages/Dashboard.jsx` | KPI cards + attendance bar chart + giving pie chart |
| `src/pages/ResourcePage.jsx` | One generic page that renders any module's table + CRUD modal, driven by `modules.js` |
| `src/App.jsx` | Routes: `/login`, `/` (dashboard), `/:module` (generic page) |

**Key design choice — config-driven UI:** the same `ResourcePage` component
serves all eleven CRUD modules. To add or change a module's fields you edit
`config/modules.js` only — no new page components required.

---

## 10. Running, Seeding & Verifying

### 10.1 Seed demo data

```bash
cd server
npm run seed
```
**Purpose:** clears the seeded collections and inserts an **admin user**
(`admin@church.org` / `admin123`) plus sample members, a ministry, an event,
donations, attendance, a sermon, a prayer request and an announcement — so the
app is immediately explorable.

### 10.2 Start the backend

```bash
npm run dev        # development (auto-reload) — http://localhost:5000
# or
npm start          # production
```

### 10.3 Start the frontend

```bash
cd client
npm run dev        # http://localhost:5173
```

### 10.4 Verification performed during this build

```bash
# API health
curl -s http://localhost:5000/api/health
# → {"status":"ok","message":"Church Management API is running"}

# Login returns a JWT (171-char token confirmed)
curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@church.org","password":"admin123"}'

# Authenticated read returns seeded members
curl -s http://localhost:5000/api/members -H "Authorization: Bearer <TOKEN>"

# Dashboard aggregation (verified output):
# {"totalMembers":4,"newThisMonth":4,"activeGroups":1,"upcomingEvents":1,
#  "openPrayers":1,"givingThisMonth":750,
#  "givingByFund":[{"_id":"building","total":500},{"_id":"tithe","total":200},
#                  {"_id":"offering","total":50}], "attendanceTrend":[…]}

# Frontend production build (verified): "✓ built in 5.60s"
cd client && npm run build
```

All checks passed: DB connects, seed runs, JWT login works, RBAC-protected
endpoints respond, the dashboard aggregation returns correct totals, and the
React app builds for production.

---

## 11. Command Reference

A consolidated list of **every command used** and its purpose.

| Command | Purpose |
|---------|---------|
| `node --version` | Verify Node.js runtime is installed |
| `npm --version` | Verify npm package manager |
| `mongod --version` | Verify MongoDB server is installed |
| `pgrep -x mongod` | Check the MongoDB daemon is running |
| `mkdir -p server/{…}` | Create the backend folder structure |
| `npm init -y` | Generate `package.json` for the backend |
| `npm install express mongoose dotenv cors morgan bcryptjs jsonwebtoken express-async-handler` | Install backend runtime dependencies |
| `npm install --save-dev nodemon` | Install dev auto-reload tool |
| `cp .env.example .env` | Create local environment config from template |
| `npm run seed` | Seed the database with admin + demo data |
| `npm run dev` (server) | Run the API with auto-reload |
| `npm start` (server) | Run the API in production mode |
| `npm create vite@latest client -- --template react` | Scaffold the React app |
| `npm install` (client) | Install frontend dependencies |
| `npm install axios react-router-dom recharts` | Add HTTP client, router, charts |
| `npm run dev` (client) | Start the Vite dev server |
| `npm run build` (client) | Produce the optimized production bundle |
| `npm run preview` (client) | Serve the production build locally |
| `curl … /api/health` | Smoke-test the API is up |
| `curl … /api/auth/login` | Obtain a JWT for testing |
| `curl … /api/members` | Verify authenticated CRUD reads |
| `curl … /api/dashboard/stats` | Verify analytics aggregation |

---

## 12. Deployment Notes

**Backend**
1. Set production env vars: `NODE_ENV=production`, a strong `JWT_SECRET`, and a
   managed `MONGO_URI` (e.g. MongoDB Atlas).
2. Host on a Node platform (Render, Railway, Fly.io, a VPS with PM2, etc.).
3. `npm start` runs the server.

**Frontend**
1. `npm run build` outputs static files to `client/dist/`.
2. Host on any static host (Netlify, Vercel, Nginx, S3+CloudFront).
3. Point the API base URL at the deployed backend (replace the dev proxy with
   an env-configured base URL, or serve the SPA from the same origin behind a
   reverse proxy).

**Single-origin option:** serve `client/dist` as static files from Express in
production to avoid CORS entirely.

---

## 13. Security Checklist & Roadmap

**Already implemented**
- Password hashing (bcrypt), JWT auth, role-based authorization, server-side
  validation via Mongoose, password field excluded from queries, centralised
  error handling that hides stack traces in production.

**Recommended hardening before production**
- Add `helmet` (secure HTTP headers) and `express-rate-limit` (brute-force
  protection on `/auth`).
- Input validation with `joi`/`zod` at the route layer.
- Refresh tokens + short-lived access tokens; httpOnly cookies instead of
  `localStorage` for higher-security deployments.
- HTTPS everywhere; restrict `CORS` to the known client origin.
- Audit logging for finance and child check-in actions.

**Feature roadmap (modern-church extensions)**
- Online giving via Stripe / mobile-money gateway integration.
- Email/SMS delivery for announcements (e.g. SendGrid, Twilio).
- Live-stream embedding in the sermon module.
- QR-code based attendance & children's check-in kiosks.
- Member self-service portal & mobile app.
- Reporting exports (PDF/CSV) for finance and membership.

---

*Built with the MERN stack — MongoDB, Express, React, Node.js.*
