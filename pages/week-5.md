---
layout: week
week: 5
topic: React & Modern Frontend
summary: Components, props, state, events, lists, forms, hooks, routing.
chapterLabel: WEEK 5 / REACT + MODERN FRONTEND
kicker: WEEK 5 · COMPONENTS ALL THE WAY DOWN
project: A React version of the workshop app
---

# Build UIs from small, reusable pieces

In Week 4 you updated the DOM by hand. React lets you **describe what the UI should look like for the current data**, and it updates the DOM for you.

---
layout: two-cols-kicker
kicker: INTRODUCTION TO REACT
---

# UI = f(state)

::left::

### Vanilla JS: *how* to update
```js
count++
countEl.textContent = count
if (count > 5) badge.classList.add('hot')
```

### React: *what* it should be
```jsx
<span className={count > 5 ? 'hot' : ''}>
  {count}
</span>
```

::right::

<v-clicks>

- You describe the UI for any given **state**
- When state changes, React **re-renders** and patches the DOM
- **JSX** = HTML-like syntax inside JavaScript
- Start a project:

</v-clicks>

<div v-click>

```bash
npm create vite@latest workshops -- --template react
cd workshops && npm install && npm run dev
```

</div>

---
layout: two-cols-kicker
kicker: COMPONENTS / PROPS
split: 1.2fr 1fr
---

# Components are functions that return UI

::left::

```jsx {1-9|11-19}{maxHeight:'330px'}
function WorkshopCard({ title, price, seats }) {
  return (
    <article className="workshop-card">
      <h3>{title}</h3>
      <p>₦{price.toLocaleString()}</p>
      {seats === 0 && <span className="badge">Sold out</span>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <h1>Workshops</h1>
      <WorkshopCard title="Print your story" price={8000} seats={4} />
      <WorkshopCard title="Build with sound" price={12000} seats={0} />
    </main>
  )
}
```

::right::

<v-clicks>

- Component names start with a **Capital letter**
- **Props** are inputs, passed like attributes
- Props are **read-only** inside the component
- JSX differences: `className`, `htmlFor`, `{expressions}`, one root element
- One component per file, named like the component

</v-clicks>

---
layout: two-cols-kicker
kicker: STATE / EVENT HANDLING
split: 1.2fr 1fr
---

# State is data that changes over time

::left::

```jsx
import { useState } from 'react'

function SeatPicker({ max }) {
  const [seats, setSeats] = useState(1)

  return (
    <div>
      <button onClick={() => setSeats(s => Math.max(1, s - 1))}>−</button>
      <output>{seats}</output>
      <button onClick={() => setSeats(s => Math.min(max, s + 1))}>+</button>
      <p>Total: ₦{(seats * 8000).toLocaleString()}</p>
    </div>
  )
}
```

::right::

<v-clicks>

- `useState(initial)` → `[value, setValue]`
- Calling the setter **re-renders** the component
- Never change state directly: `seats++` ✖
- Use the function form `setSeats(s => s + 1)` when the new value depends on the old
- Events are camelCase props: `onClick`, `onChange`, `onSubmit`
- Pass a **function**, don't call it: `onClick={handle}` not `onClick={handle()}`

</v-clicks>

---
layout: two-cols-kicker
kicker: CONDITIONAL RENDERING / LISTS
split: 1.2fr 1fr
---

# Show the right thing, for every item

::left::

```jsx
function WorkshopList({ workshops, loading, error }) {
  if (loading) return <p>Loading…</p>
  if (error) return <p role="alert">{error}</p>
  if (workshops.length === 0) return <p>No workshops yet.</p>

  return (
    <ul className="workshop-grid">
      {workshops.map(w => (
        <li key={w.id}>
          <WorkshopCard {...w} />
        </li>
      ))}
    </ul>
  )
}
```

::right::

<v-clicks>

- Early `return` for loading / error / empty states
- Inline: `cond && <X/>` or `cond ? <A/> : <B/>`
- Lists: `.map()` an array into elements
- Every list item needs a stable, unique **`key`**: use an id, **not** the index
- Reuse: one `WorkshopCard`, many workshops

</v-clicks>

---
layout: two-cols-kicker
kicker: FORMS IN REACT
split: 1.2fr 1fr
---

# Controlled inputs keep state in charge

::left::

```jsx {*}{maxHeight:'300px'}
function SignupForm({ onSignup }) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [error, setError] = useState('')

  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.email.includes('@')) return setError('Enter a valid email')
    onSignup(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={form.name} onChange={update} />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" value={form.email} onChange={update} />
      {error && <p role="alert">{error}</p>}
      <button>Join</button>
    </form>
  )
}
```

::right::

<v-clicks>

- `value` comes **from state**
- `onChange` writes **to state**
- One `update` handler for all fields via the `name` attribute
- Same accessibility rules as Week 1: labels, `htmlFor`, error messages
- Pass data **up** with a callback prop (`onSignup`)

</v-clicks>

---
layout: two-cols-kicker
kicker: REACT HOOKS
split: 1.3fr 1fr
---

# `useEffect` syncs with the outside world

::left::

```jsx {*}{maxHeight:'330px'}
import { useEffect, useState } from 'react'

function useWorkshops() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/workshops', { signal: controller.signal })
      .then(res => res.ok ? res.json() : Promise.reject(res.status))
      .then(setData)
      .catch(err => err.name !== 'AbortError' && setError('Could not load'))
      .finally(() => setLoading(false))
    return () => controller.abort()   // clean-up
  }, [])                              // [] = run once on mount

  return { data, loading, error }
}
```

::right::

| Hook | For |
| --- | --- |
| `useState` | local data |
| `useEffect` | fetching, timers, subscriptions |
| `useRef` | DOM nodes, values that don't re-render |
| `useContext` | data shared across the tree |
| `useMemo` | caching slow calculations |

<p class="text-sm mt-2">Rules: call hooks at the <strong>top level</strong>, only in components or custom hooks (<code>useSomething</code>).</p>

---
layout: two-cols-kicker
kicker: ROUTING
split: 1.2fr 1fr
---

# Many pages, one app

::left::

```jsx {*}{maxHeight:'300px'}
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> · <Link to="/workshops">Workshops</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workshops" element={<WorkshopList />} />
        <Route path="/workshops/:id" element={<WorkshopDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

function WorkshopDetail() {
  const { id } = useParams()
  // fetch the workshop by id…
}
```

::right::

<v-clicks>

- `npm install react-router`
- URL changes **without a full page reload**
- `<Link>` instead of `<a>` for internal links
- `:id` = a URL parameter, read with `useParams()`
- `*` catches unknown routes → a 404 page

</v-clicks>

---
kicker: STRUCTURING A REACT APPLICATION
---

# A folder layout that scales

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-2">
<div>

```text
src/
├─ main.jsx          ← entry, mounts <App/>
├─ App.jsx           ← routes + layout
├─ pages/            ← one per route
│  ├─ Home.jsx
│  └─ Workshops.jsx
├─ components/       ← reusable UI
│  ├─ WorkshopCard.jsx
│  └─ SignupForm.jsx
├─ hooks/            ← useWorkshops.js
├─ api/              ← fetch helpers
└─ styles/
```

</div>
<div>

<v-clicks>

- **Pages** know about routes and data
- **Components** just render props: easy to reuse
- **Hooks** hold reusable stateful logic
- **api/** keeps every `fetch` in one place, so swapping to your Week 6 backend is a one-file change
- Lift state **up** to the closest common parent that needs it

</v-clicks>

</div>
</div>

---
layout: two-cols-kicker
kicker: LIVE 09 / REACT WORKSHOPS APP
---

# Rebuild the campaign page in React

::left::

<v-clicks>

1. `npm create vite@latest` → React template
2. Move header, hero and footer into components
3. Render workshops from an **array** with `.map()`
4. Add a **filter** input (controlled, `useState`)
5. Load workshops with `useEffect` + `fetch` from a JSON file in `public/`
6. Add a `/workshops/:id` detail route

</v-clicks>

::right::

```text
Header ── Hero ── WorkshopList ── Footer
                     │
                     ├─ SearchBox   (state: query)
                     └─ WorkshopCard × n
```

<div class="prompt mt-4">Keep your Week 2 CSS. React changes <em>how</em> you build the page, not how it looks.</div>

---
kicker: RECAP / HOMEWORK
---

# You think in components now

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><h3>Components</h3>props in, UI out</div>
  <div class="card"><h3>State</h3>useState, events</div>
  <div class="card"><h3>Effects</h3>useEffect, fetch</div>
  <div class="card"><h3>Routes</h3>pages, params</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework: React application
Convert your Week 4 API app to React: **at least 4 components**, a controlled form or search, loading/error states, and **two routes**. Push it to GitHub.

</div>

<p class="mt-6 text-amber font-bold">Week 6 → build the API your React app talks to</p>
