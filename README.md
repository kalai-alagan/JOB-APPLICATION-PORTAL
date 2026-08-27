# Job Application Portal — LinkedIn Clone

![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?style=flat&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green)

A full-stack **LinkedIn-inspired Job Application Portal** where users can register, browse jobs, apply, and track applications. Built with **Next.js 16 App Router**, **React 19**, **TypeScript**, **better-sqlite3**, and **JWT authentication** via `jose` + `bcryptjs`. Focused on clean UI, type safety, and a complete auth + job + application workflow.

**Features demonstrated:** Auth (register/login/logout/me), Job CRUD, Apply-to-Job, Application Status, Protected Routes, SQLite persistence, Seeding.

---

## ✨ Features

### Authentication
- **Register** — `POST /api/auth/register` with `bcryptjs` password hashing
- **Login** — `POST /api/auth/login` with JWT (`jose` SignJWT, HS256, 24h expiry) stored in HTTP-only cookie
- **Me / Session** — `GET /api/auth/me` verifies token via `jose` + `cookies()` from `next/headers`
- **Logout** — `POST /api/auth/logout` clears cookie
- **Protected Routes:** Middleware checks session via `getSession()` and redirects unauthenticated users

### Jobs
- **Browse Jobs** — `GET /api/jobs` lists all jobs with company, location, salary, experience, description
- **Job Detail** — `GET /api/jobs/[id]` fetch single job
- **Create Job** (authenticated / recruiter) — extendable via `POST /api/jobs`
- **Cyber Jobs Seeding:** `seed-cyber-jobs.js` populates realistic SOC / Cybersecurity roles; `seed-jobs.js`, `update_indian_names.js` for localization

### Applications
- **Apply to Job** — `POST /api/jobs/[id]/apply` creates application (unique constraint `UNIQUE(job_id, user_id)` prevents duplicate applies)
- **View Applications** — `GET /api/applications` lists current user's applications
- **Application Status** — `/applications` and `/status` pages show `pending` / `accepted` / `rejected` with timestamps

### UI / UX
- **App Router Structure:** `/login`, `/register`, `/jobs`, `/applications`, `/status`
- **Components:** `Navbar.tsx` with auth-aware links, `globals.css` + `page.module.css` for styling, `lucide-react` icons
- **Responsive** and accessible, with loading and error states

### Database
- **SQLite via `better-sqlite3`** — file `linkedin.db` (32KB, git-tracked for demo)
- **Tables:** `users`, `jobs`, `applications`, `posts` (see `src/lib/db.ts`)
- **Foreign Keys & Constraints:** `UNIQUE(job_id, user_id)` on applications, `FOREIGN KEY` references

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16.2.4 (App Router), React 19.2, React DOM 19.2 |
| **Language** | TypeScript 5 |
| **Database** | `better-sqlite3` 12.9, SQLite (`linkedin.db`) |
| **Auth** | `bcryptjs` 3.0, `jose` 6.2 (JWT), `cookie` 1.1, `next/headers` cookies |
| **Styling** | `globals.css`, `page.module.css`, `lucide-react` 1.14 |
| **Lint** | ESLint 9 + `eslint-config-next` |
| **Types** | `@types/node`, `@types/react`, `@types/bcryptjs`, `@types/better-sqlite3`, `@types/cookie` |

---

## 📁 Project Structure

```
linkedin-clone/
├── public/
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── register/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   └── me/route.ts
│   │   │   ├── jobs/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/apply/route.ts
│   │   │   └── applications/
│   │   │       ├── route.ts
│   │   │       └── [id]/route.ts
│   │   ├── jobs/page.tsx
│   │   ├── applications/page.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── status/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── page.module.css
│   ├── components/
│   │   └── Navbar.tsx
│   └── lib/
│       ├── auth.ts             # signToken, verifyToken, getSession (jose)
│       └── db.ts               # better-sqlite3 init + CREATE TABLEs
├── linkedin.db                 # SQLite database (demo data)
├── seed.js, seed-jobs.js, seed-cyber-jobs.js, update_names.js, update_indian_names.js
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ (Node 20+ recommended)
- npm 9+

### 1. Clone & Install

```bash
git clone https://github.com/kalai-alagan/JOB-APPLICATION-PORTAL.git
cd JOB-APPLICATION-PORTAL
# or if cloned as linkedin-clone
cd linkedin-clone
npm install
```

Native module `better-sqlite3` requires build tools on Windows:
- Install **Visual Studio Build Tools** or `npm install --global windows-build-tools` if `npm install` fails to compile.

### 2. Environment Variables (Optional)

Create `.env.local` in the project root (for production, set a strong secret):

```env
JWT_SECRET=your-super-secret-key-change-in-production
```

> Current default in `src/lib/auth.ts` is `super-secret-key-linkedin-clone` — replace via env in production.

### 3. Initialize & Seed Database

The database auto-creates on first run via `src/lib/db.ts`. To seed demo jobs:

```bash
node seed.js
# or
node seed-jobs.js
node seed-cyber-jobs.js
# optional localization
node update_indian_names.js
```

This populates `jobs` table with sample roles.

### 4. Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000` — page auto-reloads on edits.

### 5. Build & Start

```bash
npm run build
npm start
```

### 6. Lint

```bash
npm run lint
```

---

## 🔌 API Reference

### Auth

#### `POST /api/auth/register`
```json
// Request
{ "name": "Aanya Sharma", "email": "aanya@example.com", "password": "Secure123", "role": "user" }

// Success 201
{ "user": { "id": 1, "email": "aanya@example.com", "name": "Aanya Sharma" } }
// Sets HTTP-only cookie: token=<JWT>
```

#### `POST /api/auth/login`
```json
// Request
{ "email": "aanya@example.com", "password": "Secure123" }

// Success 200 — sets token cookie
// Error 401 — Invalid credentials
```

#### `GET /api/auth/me`
Returns current session via cookie.
```json
// Success 200
{ "user": { "id": 1, "email": "aanya@example.com", "name": "Aanya Sharma", "role": "user" } }
// Error 401 — Not authenticated
```

#### `POST /api/auth/logout`
Clears `token` cookie.

### Jobs

#### `GET /api/jobs`
List all jobs.

#### `GET /api/jobs/[id]`
Get single job by ID.

#### `POST /api/jobs/[id]/apply` 🔒 Auth required
Apply to a job (prevents duplicate via `UNIQUE(job_id, user_id)`).

**Success `201`:**
```json
{ "id": 1, "job_id": 5, "user_id": 1, "status": "pending", "created_at": "2026-05-02T..." }
```

**Error `409`:** Already applied

### Applications

#### `GET /api/applications` 🔒
List current user's applications with job details.

#### `PATCH /api/applications/[id]` 🔒 (if implemented)
Update status (e.g., recruiter accepts/rejects).

---

## 🗄 Database Schema

Defined in `src/lib/db.ts`:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  headline TEXT,
  avatar_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  salary TEXT NOT NULL DEFAULT '₹8,00,000 - ₹12,00,000',
  experience TEXT NOT NULL DEFAULT '2-4 Years',
  description TEXT NOT NULL,
  posted_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (posted_by) REFERENCES users (id)
);

CREATE TABLE applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_id) REFERENCES jobs (id),
  FOREIGN KEY (user_id) REFERENCES users (id),
  UNIQUE(job_id, user_id)
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
);
```

---

## 🔒 Security Notes

- Passwords hashed with `bcryptjs` (salted, never stored in plain text).
- JWT signed with `HS256` via `jose`, 24h expiry, stored in HTTP-only cookie (XSS mitigation).
- `better-sqlite3` is synchronous and safe for low-concurrency demo; for production, use PostgreSQL / MySQL with connection pooling.
- Change `secretKey` in `src/lib/auth.ts` to an environment variable before deploying.
- Add rate limiting and CSRF protection for production.

---

## 🌐 Deployment

### Vercel (Recommended for Next.js)
1. Push to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Set `JWT_SECRET` in Environment Variables
4. Deploy — SQLite file `linkedin.db` is included, but for serverless, migrate to Vercel Postgres / Turso.

### Docker (SQLite persists via volume)
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🤝 Contributing

1. Fork the repo
2. Branch: `git checkout -b feature/jobs-filter`
3. Commit: `git commit -m "feat: add jobs filter by location"`
4. Push: `git push origin feature/jobs-filter`
5. Open a Pull Request

---

## 📄 License

MIT License

---

## 👤 Author

**Kalai Alagan**
- GitHub: [@kalai-alagan](https://github.com/kalai-alagan)
- Email: kalaialagan174@gmail.com
- Portfolio: See `portfolio` repository

---

> Built as a LinkedIn-inspired job portal to demonstrate full-stack Next.js, JWT auth, and SQLite — focused on type-safe, production-ready patterns.
