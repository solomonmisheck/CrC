# ⛪ Church Management System (MERN)

A full-stack Church Management System built with the **MERN** stack
(**M**ongoDB, **E**xpress, **R**eact, **N**ode.js). It provides the modules a
modern, technology-enabled church needs: member directory, families, groups &
ministries, events & calendar, attendance, online/offline giving & finance,
sermon/media library, prayer requests, announcements, volunteer scheduling,
children's secure check-in, and an analytics dashboard.

> **Full build documentation** — every step, command, and its purpose — is in
> [`DOCUMENTATION.md`](./DOCUMENTATION.md).

---

## Tech Stack

| Layer      | Technology                                              |
|------------|---------------------------------------------------------|
| Database   | MongoDB + Mongoose ODM                                  |
| Backend    | Node.js, Express, JWT auth, bcrypt                      |
| Frontend   | React 18, React Router, Axios, Recharts, Vite          |
| Auth       | JSON Web Tokens with role-based access control (RBAC)   |

---

## Modules

| # | Module | Description |
|---|--------|-------------|
| 1 | **Members** | Congregation directory, profiles, membership lifecycle |
| 2 | **Families** | Households for pastoral care & giving statements |
| 3 | **Groups & Ministries** | Small groups, departments, choirs, committees |
| 4 | **Events & Calendar** | Services, conferences, outreach, registrations |
| 5 | **Attendance** | Per-member check-ins and aggregate head counts |
| 6 | **Giving & Finance** | Tithes, offerings, funds, multiple payment methods |
| 7 | **Sermons & Media** | Audio/video/notes library with series & scripture |
| 8 | **Prayer Requests** | Requests, categories, status & pastoral follow-up |
| 9 | **Announcements** | Bulletin board / multi-channel communication |
| 10 | **Volunteer Scheduling** | Serving-team rosters & confirmations |
| 11 | **Children's Check-in** | Secure check-in/out with guardian security codes |
| 12 | **Dashboard** | Live stats, attendance trend & giving analytics |

---

## Quick Start

Prerequisites: **Node.js ≥ 18**, **MongoDB ≥ 6** running locally (or a MongoDB
Atlas connection string).

```bash
# 1. Backend
cd server
npm install
cp .env.example .env          # then edit .env (set MONGO_URI, JWT_SECRET)
npm run seed                  # create admin user + sample data
npm run dev                   # API at http://localhost:5000

# 2. Frontend (in a second terminal)
cd client
npm install
npm run dev                   # app at http://localhost:5173
```

Log in with the seeded admin account:

```
Email:    admin@church.org
Password: admin123
```

---

## Project Structure

```
CrC/
├── README.md
├── DOCUMENTATION.md          # full step-by-step build log
├── server/                   # Express + MongoDB API
│   ├── server.js             # app entry point
│   ├── config/db.js          # Mongo connection
│   ├── models/               # 12 Mongoose schemas
│   ├── controllers/          # auth + dashboard logic
│   ├── routes/               # one router per module
│   ├── middleware/           # auth (JWT/RBAC) + error handling
│   ├── utils/                # token, generic CRUD factory & router
│   └── seed/seed.js          # demo data seeder
└── client/                   # React (Vite) single-page app
    └── src/
        ├── api/client.js     # axios instance + JWT interceptor
        ├── context/          # auth context
        ├── components/       # Layout, Modal, forms, route guard
        ├── config/modules.js # declarative module/field config
        └── pages/            # Login, Dashboard, generic ResourcePage
```

---

## License

MIT
