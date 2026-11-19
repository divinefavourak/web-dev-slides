---
layout: week
week: 6
topic: Backend & APIs
summary: Node.js, Express, REST, routing, controllers, middleware, validation.
chapterLabel: WEEK 6 / BACKEND DEVELOPMENT + APIS
kicker: WEEK 6 · THE OTHER SIDE OF THE REQUEST
project: A REST API for workshops with Express.js
---

# Be the server

Since Week 1 the browser has been asking and *someone else's* server has been answering. This week **you** write the server.

---
layout: two-cols-kicker
kicker: INTRODUCTION TO BACKEND ENGINEERING
---

# What does the backend actually do?

::left::

<v-clicks>

- **Stores** data permanently (Week 7: databases)
- **Enforces rules**: who can do what, what's valid
- **Keeps secrets**: API keys, passwords, payment logic
- **Shares** data with many clients: web, mobile, other servers
- **Does heavy work**: emails, images, reports

</v-clicks>

::right::

<div class="card" v-click>

### Why not do it all in the browser?
Everything in the browser can be **read and changed by the user**. Open DevTools and you can edit any JavaScript, any request. Rules and secrets must live on a machine **you** control.

</div>

---
kicker: CLIENT–SERVER COMMUNICATION
---

# One request, start to finish

```mermaid {scale: 0.66}
sequenceDiagram
  participant B as Browser (React)
  participant S as Express server
  participant D as Database
  B->>S: POST /api/bookings  {workshopId: 2, seats: 1}
  S->>S: middleware: parse JSON, check auth, validate
  S->>D: INSERT booking
  D-->>S: new row (id 41)
  S-->>B: 201 Created  {id: 41, …}
  B->>B: update state → re-render
```

---
layout: two-cols-kicker
kicker: REST APIS
split: 1.3fr 1fr
---

# REST: resources + HTTP verbs

::left::

| Verb | Path | Does | Success |
| --- | --- | --- | --- |
| `GET` | `/api/workshops` | list all | <span class="text-teal">200</span> |
| `GET` | `/api/workshops/2` | get one | <span class="text-teal">200</span> |
| `POST` | `/api/workshops` | create | <span class="text-teal">201</span> |
| `PATCH` | `/api/workshops/2` | update part | <span class="text-teal">200</span> |
| `DELETE` | `/api/workshops/2` | remove | <span class="text-teal">204</span> |

::right::

<v-clicks>

- URLs name **things** (nouns), verbs say **what to do**
- Use plural nouns: `/workshops`, not `/getWorkshop`
- Send and receive **JSON**
- Status codes tell the story: `2xx` ok · `4xx` client's fault · `5xx` server's fault
- `400` bad input · `401` not logged in · `403` not allowed · `404` not found

</v-clicks>

---
layout: two-cols-kicker
kicker: NODE.JS FUNDAMENTALS
split: 1.2fr 1fr
---

# Node.js: JavaScript outside the browser

::left::

```js
// hello.mjs   → run with:  node hello.mjs
import { readFile } from 'node:fs/promises'

const raw = await readFile('./workshops.json', 'utf8')
const workshops = JSON.parse(raw)

console.log(`Loaded ${workshops.length} workshops`)
console.log(process.env.PORT ?? 'no PORT set')
```

```bash
npm init -y          # creates package.json
npm install express  # adds a dependency
```

::right::

<v-clicks>

- Same language, **different APIs**: no `document`, no `window`
- Gains: files (`fs`), network, `process.env`
- **npm** installs packages into `node_modules/`
- `package.json` lists dependencies + scripts
- Add `"type": "module"` to use `import`/`export`
- **Never commit** `node_modules/` or `.env`

</v-clicks>

---
layout: two-cols-kicker
kicker: BACKEND DEVELOPMENT WITH EXPRESS.JS
split: 1.3fr 1fr
---

# Your first Express server

::left::

```js {*}{maxHeight:'300px'}
// server.js
import express from 'express'

const app = express()
app.use(express.json())          // parse JSON bodies

const workshops = [
  { id: 1, title: 'Print your story', seats: 4 },
  { id: 2, title: 'Build with sound', seats: 0 },
]

app.get('/api/workshops', (req, res) => {
  res.json(workshops)
})

app.get('/api/workshops/:id', (req, res) => {
  const w = workshops.find(w => w.id === Number(req.params.id))
  if (!w) return res.status(404).json({ error: 'Not found' })
  res.json(w)
})

app.listen(3000, () => console.log('http://localhost:3000'))
```

::right::

<v-clicks>

- `app.get(path, handler)`: one route
- `req.params`: `:id` from the URL
- `req.query`: `?search=print`
- `req.body`: JSON sent by the client
- `res.json(data)`, `res.status(code)`
- Run with `node --watch server.js` for auto-restart

</v-clicks>

---
layout: two-cols-kicker
kicker: ROUTING AND CONTROLLERS
---

# Split routes from logic as the app grows

::left::

```js
// routes/workshops.js
import { Router } from 'express'
import * as ctrl from '../controllers/workshops.js'

const router = Router()
router.get('/', ctrl.list)
router.get('/:id', ctrl.getOne)
router.post('/', ctrl.create)
export default router

// server.js
app.use('/api/workshops', workshopsRouter)
```

::right::

```js
// controllers/workshops.js
export async function list(req, res) {
  const { search = '' } = req.query
  const items = await Workshops.findAll({ search })
  res.json(items)
}

export async function create(req, res) {
  const created = await Workshops.create(req.body)
  res.status(201).json(created)
}
```

<p class="text-sm"><strong>Routes</strong> = which URL. <strong>Controllers</strong> = what happens. <strong>Models</strong> = how data is stored (Week 7).</p>

---
layout: two-cols-kicker
kicker: MIDDLEWARE
split: 0.8fr 1.2fr
---

# Middleware: functions every request passes through

::left::

```mermaid {scale: 0.5}
graph TD
  R[Request] --> A[express.json]
  A --> B[logger]
  B --> C{auth?}
  C -- no --> X[401]
  C -- yes --> D[route handler]
  D --> E[Response]
  D -. throws .-> F[error handler]
```

::right::

```js
function logger(req, res, next) {
  const start = Date.now()
  res.on('finish', () =>
    console.log(req.method, req.url, res.statusCode, `${Date.now() - start}ms`))
  next()                        // pass it on!
}

app.use(logger)                 // every route
app.post('/api/bookings', requireAuth, createBooking) // one route
```

<p class="text-sm">Forget to call <code>next()</code> or send a response, and the request <strong>hangs forever</strong>.</p>

---
layout: two-cols-kicker
kicker: REQUEST VALIDATION / ERROR HANDLING
---

# Never trust the client

::left::

```js
import { z } from 'zod'

const WorkshopInput = z.object({
  title: z.string().min(3).max(80),
  seats: z.number().int().min(0),
})

export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)
    if (!result.success)
      return res.status(400).json({ errors: result.error.issues })
    req.body = result.data
    next()
  }
}

router.post('/', validate(WorkshopInput), ctrl.create)
```

::right::

```js
// last middleware: catches anything thrown
app.use((err, req, res, next) => {
  console.error(err)
  const status = err.status ?? 500
  res.status(status).json({
    error: status === 500 ? 'Something went wrong' : err.message,
  })
})
```

<v-clicks>

- Validate **shape, type and limits** of all input
- Return `400` with useful messages
- One **error handler** with four arguments
- Don't leak stack traces to users

</v-clicks>

---
layout: two-cols-kicker
kicker: BUILDING AND CONSUMING APIS
---

# Test it before you connect it

::left::

### Postman / Bruno
Save requests in a collection: method, URL, headers, JSON body. Re-run them after every change.

### From the terminal
```bash
curl http://localhost:3000/api/workshops

curl -X POST http://localhost:3000/api/workshops \
  -H "Content-Type: application/json" \
  -d '{"title":"Bind a zine","seats":8}'
```

::right::

### From React (Week 5)
```js
// src/api/workshops.js
const BASE = import.meta.env.VITE_API_URL

export async function getWorkshops() {
  const res = await fetch(`${BASE}/api/workshops`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
```

<p class="text-sm">Different ports = different origins. Enable <strong>CORS</strong> on the server: <code>app.use(cors({ origin: 'http://localhost:5173' }))</code></p>

---
layout: two-cols-kicker
kicker: LIVE 10 / WORKSHOPS API
---

# Build a full CRUD API

::left::

<v-clicks>

1. `npm init -y` → install `express`, `cors`, `zod`
2. `GET /api/workshops` with `?search=`
3. `GET /api/workshops/:id` → `404` when missing
4. `POST` with validation → `201`
5. `PATCH` and `DELETE`
6. Logger + error-handling middleware
7. Test every route in Bruno/Postman

</v-clicks>

::right::

```text
workshops-api/
├─ server.js
├─ routes/workshops.js
├─ controllers/workshops.js
├─ middleware/
│  ├─ logger.js
│  ├─ validate.js
│  └─ errors.js
├─ data/workshops.json   ← DB next week
└─ package.json
```

---
kicker: RECAP / HOMEWORK
---

# You built the other half of the web

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><h3>REST</h3>resources, verbs, status codes</div>
  <div class="card"><h3>Express</h3>routes, controllers</div>
  <div class="card"><h3>Middleware</h3>logging, auth, errors</div>
  <div class="card"><h3>Safety</h3>validation</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework: REST API with Express.js
Build an API for **your own project's main resource** with all five CRUD routes, validation, proper status codes and an error handler. Include a Bruno/Postman collection in the repo.

</div>

<p class="mt-6 text-amber font-bold">Week 7 → store it for real: PostgreSQL + authentication</p>
