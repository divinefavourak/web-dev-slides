---
layout: week
week: 7
topic: Databases, Auth & Full-Stack
summary: SQL, PostgreSQL, schema design, auth, password hashing, JWT, integration.
chapterLabel: WEEK 7 / DATABASES, AUTH + FULL-STACK
kicker: WEEK 7 · DATA THAT LASTS, USERS YOU TRUST
project: A database-backed app with sign-up and login
---

# Make it remember, make it secure

Restart last week's server and every new workshop is gone. This week the data goes into **PostgreSQL**, users get **accounts**, and React talks to the real backend.

---
layout: two-cols-kicker
kicker: INTRODUCTION TO DATABASES
---

# Why a database?

::left::

<v-clicks>

- **Persistent**: survives restarts and crashes
- **Concurrent**: many users at once, safely
- **Queryable**: "workshops with free seats this Saturday"
- **Consistent**: rules (constraints) stop bad data

</v-clicks>

::right::

| Relational (SQL) | Document (NoSQL) |
| --- | --- |
| tables, rows, columns | JSON-like documents |
| fixed schema | flexible schema |
| relations via keys | nested data |
| **PostgreSQL**, MySQL | MongoDB, Firestore |

<p class="text-sm mt-2">We use <strong>PostgreSQL</strong>: free, reliable, and the default choice for most new projects.</p>

---
layout: two-cols-kicker
kicker: SQL FUNDAMENTALS
split: 1.2fr 1fr
---

# SQL: ask the database questions

::left::

```sql
CREATE TABLE workshops (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  price      INTEGER NOT NULL CHECK (price >= 0),
  seats      INTEGER NOT NULL DEFAULT 10,
  starts_at  TIMESTAMPTZ NOT NULL
);

INSERT INTO workshops (title, price, starts_at)
VALUES ('Print your story', 8000, '2026-06-14 10:00');

SELECT title, seats FROM workshops
WHERE seats > 0
ORDER BY starts_at
LIMIT 10;

UPDATE workshops SET seats = seats - 1 WHERE id = 1;
DELETE FROM workshops WHERE id = 3;
```

::right::

<v-clicks>

- **C**reate → `INSERT`
- **R**ead → `SELECT … WHERE … ORDER BY`
- **U**pdate → `UPDATE … SET … WHERE`
- **D**elete → `DELETE … WHERE`
- ⚠ `UPDATE`/`DELETE` **without `WHERE`** hits *every row*
- Practise in `psql` or a GUI (pgAdmin, TablePlus, Beekeeper)

</v-clicks>

---
kicker: DATABASE DESIGN
---

# Design tables around relationships

<div class="grid grid-cols-[1.3fr_1fr] gap-6">
<div>

```mermaid {scale: 0.58}
erDiagram
  USERS ||--o{ BOOKINGS : makes
  WORKSHOPS ||--o{ BOOKINGS : has
  USERS {
    int id PK
    text email UK
    text password_hash
    text role
  }
  WORKSHOPS {
    int id PK
    text title
    int price
    int seats
  }
  BOOKINGS {
    int id PK
    int user_id FK
    int workshop_id FK
    timestamptz created_at
  }
```

</div>
<div>

<v-clicks>

- One table per **thing**; a **primary key** per row
- **Foreign key**: points to a row in another table
- Many-to-many needs a **join table** (`bookings`)
- Reference data, don't duplicate it. `JOIN` to combine:

</v-clicks>

<div v-click>

```sql
SELECT u.email, w.title
FROM bookings b
JOIN users u ON u.id = b.user_id
JOIN workshops w ON w.id = b.workshop_id;
```

</div>

</div>
</div>

---
layout: two-cols-kicker
kicker: CONNECTING A BACKEND TO A DATABASE
split: 1.2fr 1fr
---

# From Express to PostgreSQL

::left::

```js
// db.js
import pg from 'pg'
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
})

// controllers/workshops.js
import { pool } from '../db.js'

export async function getOne(req, res) {
  const { rows } = await pool.query(
    'SELECT * FROM workshops WHERE id = $1',
    [req.params.id],
  )
  if (!rows[0]) return res.status(404).json({ error: 'Not found' })
  res.json(rows[0])
}
```

::right::

<v-clicks>

- `npm install pg` (or an ORM like Prisma / Drizzle)
- Connection string lives in **`.env`**, never in code
- **Always** use placeholders `$1, $2` with a values array

</v-clicks>

<div v-click class="card mt-3" style="border-color: var(--red)">

### ✖ SQL injection
```js
`SELECT * FROM users WHERE email = '${email}'`
```
<span class="text-sm">A user can type SQL into <code>email</code> and run it on your database.</span>

</div>

---
layout: two-cols-kicker
kicker: AUTHENTICATION AND AUTHORIZATION
---

# Who are you? What may you do?

::left::

<div class="card">

### Authentication · *who are you?*
Prove identity: email + password, Google login, magic link…
<p class="text-sm text-muted">Fails with <strong>401 Unauthorized</strong></p>

</div>

<div class="card mt-4">

### Authorization · *what may you do?*
Check permission: "only admins can delete workshops", "you can only cancel *your* booking".
<p class="text-sm text-muted">Fails with <strong>403 Forbidden</strong></p>

</div>

::right::

```js
function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Log in first' })
    if (req.user.role !== role)
      return res.status(403).json({ error: 'Not allowed' })
    next()
  }
}

router.delete('/:id', requireAuth, requireRole('admin'), ctrl.remove)
```

---
layout: two-cols-kicker
kicker: PASSWORD SECURITY
split: 1.2fr 1fr
---

# Never store a password, store a hash

::left::

```js
import bcrypt from 'bcrypt'

// sign-up
const hash = await bcrypt.hash(password, 12)
await pool.query(
  'INSERT INTO users (email, password_hash) VALUES ($1, $2)',
  [email.toLowerCase(), hash],
)

// login
const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()])
const user = rows[0]
const ok = user && await bcrypt.compare(password, user.password_hash)
if (!ok) return res.status(401).json({ error: 'Invalid email or password' })
```

::right::

<v-clicks>

- A **hash** is one-way: you can check a password against it, but never reverse it
- **bcrypt / argon2** are deliberately *slow* and *salted*
- ✖ plain text · ✖ `md5`/`sha256` alone · ✖ encryption
- Same error for "no such user" and "wrong password"
- Rate-limit login attempts
- **HTTPS** everywhere in production

</v-clicks>

---
layout: two-cols-kicker
kicker: JWT
split: 1.2fr 1fr
---

# JWT: a signed "I've logged in" pass

::left::

```js {*}{maxHeight:'330px'}
import jwt from 'jsonwebtoken'

// after a successful login
const token = jwt.sign(
  { sub: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '1h' },
)
res.json({ token })

// middleware for protected routes
export function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
```

::right::

<div class="font-mono text-xs break-all card">
<span class="text-red">eyJhbGciOiJIUzI1NiJ9</span>.<span class="text-blue">eyJzdWIiOjEsInJvbGUiOiJ1c2VyIn0</span>.<span class="text-teal">Xk3…sig</span>
<div class="mt-2 grid grid-cols-3 text-center gap-1"><span class="text-red">header</span><span class="text-blue">payload</span><span class="text-teal">signature</span></div>
</div>

<v-clicks>

- The payload is **readable by anyone**: no secrets in it
- The **signature** proves the server issued it, unchanged
- Keep `expiresIn` short
- Client sends it: `Authorization: Bearer <token>`

</v-clicks>

---
layout: two-cols-kicker
kicker: CONNECTING THE REACT FRONTEND TO THE BACKEND
split: 1fr 1.1fr
---

# Full-stack: wire it all together

::left::

```js
// src/api/client.js
const BASE = import.meta.env.VITE_API_URL

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token')
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })
  if (res.status === 401) { /* redirect to /login */ }
  if (!res.ok) throw new Error((await res.json()).error)
  return res.status === 204 ? null : res.json()
}
```

::right::

```mermaid {scale: 0.47}
sequenceDiagram
  participant R as React
  participant E as Express
  participant P as Postgres
  R->>E: POST /api/auth/login
  E->>P: SELECT user
  E-->>R: { token }
  R->>E: GET /api/bookings + Bearer token
  E->>E: requireAuth ✓
  E->>P: SELECT … WHERE user_id = $1
  E-->>R: [bookings]
```

---
layout: two-cols-kicker
kicker: LIVE 11 / BUILDING COMPLETE FULL-STACK FEATURES
---

# Feature: "My bookings"

::left::

<v-clicks>

1. Create `users`, `workshops`, `bookings` tables
2. `POST /api/auth/register` + `/login` (bcrypt + JWT)
3. `POST /api/bookings` (auth required, seat check)
4. `GET /api/bookings/me` with a `JOIN`
5. React: login form → save token → protected page
6. Show "Sold out" when seats hit 0

</v-clicks>

::right::

<div class="prompt">A feature is done when it works <strong>end to end</strong>: database → API → UI, including the error cases.</div>

<div class="card mt-4 text-sm">

### Test the unhappy paths
- wrong password → 401 message in UI
- booking a full workshop → 409 Conflict
- expired token → back to login
- someone else's booking → 403

</div>

---
kicker: RECAP / HOMEWORK
---

# You built a real full-stack feature

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><h3>SQL</h3>CRUD, JOIN, constraints</div>
  <div class="card"><h3>Postgres</h3>pg, parameters, .env</div>
  <div class="card"><h3>Auth</h3>bcrypt, JWT, roles</div>
  <div class="card"><h3>Integration</h3>React ↔ API ↔ DB</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework: authentication system
Move your Week 6 API onto PostgreSQL. Add register/login with hashed passwords and JWT, protect write routes, and connect your Week 5 React app to it.

</div>

<p class="mt-6 text-amber font-bold">Week 8 → plan, build, ship and present your capstone</p>
