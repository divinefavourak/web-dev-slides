---
layout: week
week: 4
topic: JavaScript for the Web
summary: DOM, events, form validation, fetch, JSON, async/await, real APIs.
chapterLabel: WEEK 4 / JAVASCRIPT FOR WEB DEVELOPMENT
kicker: WEEK 4 · MAKE THE PAGE RESPOND
project: An API-powered app built on the campaign page
---

# JavaScript, meet the page

Last week's JavaScript lived in the console. This week it reads and changes the page, reacts to clicks and typing, and fetches live data from APIs.

---
kicker: DOM MANIPULATION / THE TREE
---

# The DOM is the page as JavaScript sees it

<div class="grid grid-cols-[1fr_1.2fr] gap-8">
<div>

```html
<body>
  <header>
    <nav>…</nav>
  </header>
  <main>
    <h1>Make something</h1>
    <p>A weekend…</p>
  </main>
</body>
```

</div>
<div>

```mermaid {scale: 0.62}
graph TD
  doc[document] --> body
  body --> header
  body --> main
  header --> nav
  main --> h1
  main --> p
  h1 --> t1["'Make something'"]
```

</div>
</div>

<p class="text-center">The browser parses HTML into a <strong>tree of objects</strong>. Change the tree and the page updates.</p>

---
layout: two-cols-kicker
kicker: DOM MANIPULATION / SELECT → CHANGE
split: 1.4fr 1fr
---

# Find an element, then change it

::left::

```html {monaco-run} {height:'150px'}
<h1 id="title">Make something</h1>
<ul class="list"></ul>

<script>
  const title = document.querySelector('#title')
  title.textContent = 'Make something together.'
  title.style.color = '#b06f00'

  const list = document.querySelector('.list')
  for (const w of ['Print', 'Sound', 'Space']) {
    const li = document.createElement('li')
    li.textContent = w
    list.append(li)
  }
  console.log(document.querySelectorAll('li').length, 'items')
</script>
```

::right::

| Task | Method |
| --- | --- |
| find one | `querySelector('.css')` |
| find all | `querySelectorAll()` |
| change text | `.textContent = …` |
| classes | `.classList.add/toggle()` |
| attributes | `.setAttribute()` |
| create | `createElement()` + `.append()` |
| remove | `.remove()` |

> Prefer `textContent` over `innerHTML` for user data. `innerHTML` can run injected code.

---
layout: two-cols-kicker
kicker: EVENTS AND EVENT HANDLING
split: 1.4fr 1fr
---

# Events let the page react

::left::

```html {monaco-run} {height:'150px'}
<button id="like">♥ Like</button> <span id="count">0</span>
<input id="name" placeholder="Type your name">
<p id="hello"></p>

<script>
  let likes = 0
  document.querySelector('#like').addEventListener('click', () => {
    likes++
    document.querySelector('#count').textContent = likes
  })

  document.querySelector('#name').addEventListener('input', (e) => {
    document.querySelector('#hello').textContent = `Hi, ${e.target.value}!`
  })
</script>
```

::right::

<v-clicks>

- `el.addEventListener('click', handler)`
- The handler receives an **event object**: `e.target`, `e.key`…
- Common events: `click` `input` `change` `submit` `keydown` `DOMContentLoaded`
- **Delegation:** one listener on a parent handles many children, using `e.target.closest('.card')`

</v-clicks>

---
layout: two-cols-kicker
kicker: FORMS AND VALIDATION
split: 1.4fr 1fr
---

# Check the form before it leaves the browser

::left::

```html {monaco-run} {height:'150px'}
<form id="signup" novalidate>
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <button>Join</button>
  <p id="error" style="color:#c0392b" role="alert"></p>
</form>
<script>
  const form = document.querySelector('#signup')
  form.addEventListener('submit', (e) => {
    e.preventDefault()               // stop the page reload
    const email = form.email.value.trim()
    const error = form.querySelector('#error')
    if (!email.includes('@')) {
      error.textContent = 'Please enter a valid email.'
      return
    }
    error.textContent = ''
    console.log('Would send:', { email })
  })
</script>
```

::right::

<v-clicks>

- `e.preventDefault()` keeps control in JavaScript
- Read values with `form.fieldName.value`
- Show errors **next to the field**, in words, with `role="alert"`
- HTML attributes (`required`, `type="email"`, `minlength`) give free validation
- The **server must validate again**. Browser checks are for convenience, not security

</v-clicks>

---
layout: two-cols-kicker
kicker: WORKING WITH JSON
split: 1.2fr 1fr
---

# JSON is how apps exchange data

::left::

```js {monaco-run}
const workshop = { title: 'Print your story', seats: 4, tags: ['art', 'beginner'] }

const text = JSON.stringify(workshop)
console.log(text, typeof text)

const back = JSON.parse(text)
console.log(back.tags[0], typeof back)

try {
  JSON.parse("{ title: 'oops' }")
} catch (e) {
  console.log('Invalid JSON:', e.message)
}
```

::right::

<v-clicks>

- **J**ava**S**cript **O**bject **N**otation: text that looks like JS objects
- Keys and strings use **double quotes**
- No functions, no `undefined`, no comments
- `JSON.stringify(obj)` → text to send
- `JSON.parse(text)` → object to use

</v-clicks>

---
layout: two-cols-kicker
kicker: PROMISES AND ASYNC / AWAIT
split: 1.3fr 1fr
---

# A Promise is a value that arrives later

::left::

```js {monaco-run} {height:'220px'}
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms))

function checkSeats(title) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      title === 'Build with sound'
        ? reject(new Error('Sold out'))
        : resolve(4)
    }, 500)
  })
}

async function main() {
  try {
    const seats = await checkSeats('Print your story')
    console.log('Seats:', seats)
    await checkSeats('Build with sound')
  } catch (err) {
    console.log('Failed:', err.message)
  }
}
main()
```

::right::

<v-clicks>

- A Promise is **pending**, then **fulfilled** or **rejected**
- `.then(fn).catch(fn)`: the original style
- `async`/`await`: same thing, reads top to bottom ✔
- `await` only works inside an `async` function (or a module)
- Wrap in `try/catch` to handle rejections
- `Promise.all([...])` runs several at once

</v-clicks>

---
layout: two-cols-kicker
kicker: FETCH API / CONSUMING EXTERNAL APIS
split: 1.3fr 1fr
---

# `fetch` asks a server for data

::left::

```js {monaco-run}
async function loadUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3')

  if (!res.ok) throw new Error(`HTTP ${res.status}`)

  const users = await res.json()
  return users.map(u => `${u.name} · ${u.address.city}`)
}

loadUsers()
  .then(list => console.log(list))
  .catch(err => console.log('Could not load:', err.message))
```

::right::

<v-clicks>

1. `fetch(url)` → a Promise of a **Response**
2. Check `res.ok`. **fetch does not throw on 404/500**
3. `await res.json()` → parse the body
4. Render it into the DOM
5. Handle **loading** and **error** states in the UI

</v-clicks>

<p v-click class="text-sm mt-3">POST: <code>fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })</code></p>

---
layout: two-cols-kicker
kicker: LIVE 08 / BUILDING AN INTERACTIVE WEB APP
split: 1.4fr 1fr
---

# Fetch, render, filter

::left::

```html {monaco-run} {height:'150px'}
<input id="q" placeholder="Filter by name…">
<p id="status">Loading…</p>
<ul id="list"></ul>
<script type="module">
  const status = document.querySelector('#status')
  const list = document.querySelector('#list')
  let people = []

  function render(items) {
    list.replaceChildren(...items.map(p => {
      const li = document.createElement('li')
      li.textContent = `${p.name} (${p.email})`
      return li
    }))
  }

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    people = await res.json()
    status.textContent = `${people.length} people`
    render(people)
  } catch {
    status.textContent = 'Something went wrong.'
  }
  // TODO: filter on 'input' events using #q
</script>
```

::right::

<v-clicks>

1. Read the code: where are **loading**, **success** and **error** handled?
2. Add an `input` listener that filters `people` by name
3. Show "No matches" when the list is empty
4. **Stretch:** add a "Sort A–Z" button

</v-clicks>

---
kicker: RECAP / HOMEWORK
---

# Your page is now an application

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><h3>DOM</h3>select, change, create</div>
  <div class="card"><h3>Events</h3>click, input, submit</div>
  <div class="card"><h3>Data</h3>JSON, fetch</div>
  <div class="card"><h3>Async</h3>promises, async/await</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework: API-powered app
Pick a free public API (weather, books, countries, quotes…). Build a page that **fetches**, **renders** a list, lets the user **search or filter**, and shows **loading + error** states. Validate any form input.

</div>

<p class="mt-6 text-amber font-bold">Week 5 → React: the same ideas, organised into components</p>
