---
layout: week
week: 8
topic: Capstone & Shipping
summary: Architecture, planning, testing, Git workflow, deployment, demo day.
chapterLabel: WEEK 8 / CAPSTONE + SHIPPING SOFTWARE
kicker: WEEK 8 · FROM IDEA TO DEMO DAY
project: Your own full-stack capstone, deployed and presented
---

# Ship something real

You get a **theme**, not a spec. Find a problem inside it, design a solution, build it end to end, put it online and present it.

---
kicker: PROJECT ARCHITECTURE
---

# The shape of every app you've built

```mermaid {scale: 0.85}
graph LR
  U([User]) --> FE["React app<br/>Vercel"]
  FE -- "HTTPS + JSON<br/>Bearer token" --> API["Express API<br/>Render"]
  API --> MW["middleware<br/>auth · validation · errors"]
  MW --> C[controllers]
  C --> DB[("PostgreSQL<br/>managed DB")]
  API -.-> EXT["external APIs<br/>email · maps · payments"]
```

<p class="text-center text-sm">Two repos or one monorepo (<code>/client</code> + <code>/server</code>). Either works. Pick one and be consistent.</p>

---
layout: two-cols-kicker
kicker: TURNING AN IDEA INTO A TECHNICAL PLAN
---

# Plan before you code

::left::

<v-clicks>

1. **Problem**: who has it, and why does it hurt?
2. **Users + stories**: "As a ___ I want ___ so that ___"
3. **MVP**: the 3–5 stories you *must* ship
4. **Data model**: tables + relationships (ER diagram)
5. **API**: list every route: verb, path, auth?
6. **Screens**: rough sketches for each page
7. **Milestones**: what's done by each check-in

</v-clicks>

::right::

<div class="card">

### Example · theme: *"local community"*
**Problem:** tool owners and borrowers can't find each other
**MVP stories:** list a tool · browse tools · request to borrow · owner approves
**Tables:** users, tools, requests
**Nice-to-have (later):** ratings, map view, notifications

</div>

<div class="prompt mt-4">Cut scope, not quality. A small app that works beats a big one that doesn't.</div>

---
layout: two-cols-kicker
kicker: BUILDING AND INTEGRATING FRONTEND AND BACKEND
---

# Build in vertical slices

::left::

<div class="card">

### ✖ Layer by layer
All the database → all the API → all the UI → *nothing works until the last week*

</div>

<div class="card mt-4" style="border-color: var(--teal)">

### ✔ Slice by slice
**One feature at a time**, through every layer:
table → route → React page → test → commit. Something works *every day*.

</div>

::right::

<v-clicks>

- Start with **auth** (slice 1) because everything depends on it
- Then your **core** feature, then the rest
- Keep a running list in GitHub **Issues**
- Integrate early: deploy a "hello world" on day one so deployment never surprises you

</v-clicks>

---
layout: two-cols-kicker
kicker: TESTING AND DEBUGGING
---

# Find bugs on purpose

::left::

### A debugging routine
<v-clicks>

1. **Reproduce** it reliably
2. **Read** the error: message, file, line
3. **Locate**: which layer? Network tab tells you: did the request go out? What status came back?
4. **Inspect**: `console.log`, breakpoints, `debugger`
5. **Fix one thing**, then re-test
6. **Explain** it (to a friend or a rubber duck)

</v-clicks>

::right::

```js
// Vitest + Supertest: API test
import request from 'supertest'
import { app } from '../app.js'

test('rejects booking without a token', async () => {
  const res = await request(app)
    .post('/api/bookings')
    .send({ workshopId: 1 })
  expect(res.status).toBe(401)
})
```

<p class="text-sm">Test the <strong>rules</strong> (auth, validation, edge cases) first. They're the most expensive to get wrong.</p>

---
layout: two-cols-kicker
kicker: GIT AND GITHUB WORKFLOW
split: 1fr 1fr
---

# Branch, commit, pull request, merge

::left::

```mermaid {scale: 0.7}
gitGraph
  commit id: "init"
  commit id: "auth"
  branch feature/bookings
  checkout feature/bookings
  commit id: "table"
  commit id: "route"
  commit id: "UI"
  checkout main
  merge feature/bookings id: "PR #4"
  commit id: "deploy"
```

::right::

```bash
git switch -c feature/bookings
# …work…
git add -p                 # review what you stage
git commit -m "Add booking endpoint with seat check"
git push -u origin feature/bookings
# open a Pull Request on GitHub → review → merge
git switch main && git pull
```

<v-clicks>

- `main` should **always work**
- Small commits with clear messages
- PR description: what, why, how to test

</v-clicks>

---
layout: two-cols-kicker
kicker: DEPLOYMENT FUNDAMENTALS
---

# Put it on the internet

::left::

| Part | Where | Notes |
| --- | --- | --- |
| React | **Vercel** / Netlify | `npm run build` → static files |
| Express | **Render** / Railway | `npm start`, uses `PORT` env |
| PostgreSQL | Render / Neon / Supabase | copy `DATABASE_URL` |

<v-clicks>

- Set **environment variables** in each dashboard. Never commit `.env`
- Frontend needs `VITE_API_URL` = your API's URL
- API's **CORS** must allow your frontend URL
- Run migrations / `CREATE TABLE` on the prod DB

</v-clicks>

::right::

<div class="card">

### Deploy checklist
- [ ] `npm run build` works locally
- [ ] all secrets in env vars
- [ ] CORS origin = production URL
- [ ] database tables created + seeded
- [ ] sign up → log in → core feature works **on the live URL**
- [ ] check the browser console + server logs

</div>

---
layout: two-cols-kicker
kicker: PROJECT DOCUMENTATION
---

# A README that sells your project

::left::

```md {*}{maxHeight:'330px'}
# ToolShare

Borrow tools from neighbours instead of buying them.
**Live:** https://toolshare.vercel.app

![screenshot](docs/screenshot.png)

## Features
- Sign up / log in (JWT)
- List, browse and request tools

## Tech
React · Express · PostgreSQL · Render · Vercel

## Run locally
1. `cp .env.example .env` and fill it in
2. `npm install && npm run dev`

## API
| Method | Path | Auth |
| GET | /api/tools | – |
```

::right::

<v-clicks>

- **What it is** in one sentence + live link
- A **screenshot** or GIF
- How to **run it locally** (test this on a fresh clone!)
- `.env.example` with every variable name, no values
- API routes table
- What you'd build **next**

</v-clicks>

<p v-click class="prompt mt-3">Your README is often the first thing a recruiter reads.</p>

---
layout: two-cols-kicker
kicker: FINAL PRESENTATION AND DEMONSTRATION
---

# Demo day: 5 minutes, one story

::left::

<div class="grid gap-2 text-sm">
  <div class="card !py-2"><span class="step-num">0:00</span> <strong>Problem</strong>: who has it, why it matters</div>
  <div class="card !py-2"><span class="step-num">0:45</span> <strong>Solution</strong>: one sentence</div>
  <div class="card !py-2"><span class="step-num">1:15</span> <strong>Live demo</strong>: the happy path, end to end</div>
  <div class="card !py-2"><span class="step-num">3:15</span> <strong>Under the hood</strong>: architecture + one hard problem you solved</div>
  <div class="card !py-2"><span class="step-num">4:15</span> <strong>Next</strong>: what you'd add, what you learned</div>
</div>

::right::

### Assessed on
<v-clicks>

- Problem + solution clarity
- Working frontend, backend, database, auth
- Code quality + Git history
- Deployment + documentation
- Presentation + answering questions

</v-clicks>

<p v-click class="text-sm mt-3">Have a <strong>backup video</strong> of the demo in case the Wi-Fi fails.</p>

---
layout: center
kicker: THE END… OF THE BEGINNING
agenda: false
---

<div class="text-center">

<p class="kicker">THE END… OF THE BEGINNING</p>

# From blank file to shipped product

<div class="flex gap-2 justify-center items-center mt-6 text-sm">
  <span class="pill text-amber">HTML</span><span class="text-muted">→</span>
  <span class="pill text-teal">CSS</span><span class="text-muted">→</span>
  <span class="pill text-blue">JS</span><span class="text-muted">→</span>
  <span class="pill text-red">REACT</span><span class="text-muted">→</span>
  <span class="pill text-teal">EXPRESS</span><span class="text-muted">→</span>
  <span class="pill text-amber">POSTGRES</span><span class="text-muted">→</span>
  <span class="pill text-blue">SHIPPED</span>
</div>

<p class="mt-8 text-lg">Keep building. Keep shipping. <em>Show us what you make.</em></p>

</div>
