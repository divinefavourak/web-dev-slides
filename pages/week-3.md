---
layout: week
week: 3
topic: JavaScript Fundamentals
summary: Variables, types, logic, loops, functions, arrays, objects, scope, errors.
chapterLabel: WEEK 3 / JAVASCRIPT FUNDAMENTALS
kicker: WEEK 3 · THINKING IN CODE
project: A small interactive app (workshop budget calculator)
---

# Teach the page to think

HTML is the structure, CSS is the look. **JavaScript is the behaviour.** This week you learn the language itself, running every example right here on the slides.

---
layout: two-cols-kicker
kicker: JAVASCRIPT FUNDAMENTALS / WHERE IT RUNS
---

# JavaScript runs in the browser… and beyond

::left::

```html
<!-- at the end of <body> -->
<script src="app.js"></script>
```

```js {monaco-run}
console.log('Hello from JavaScript')
console.log(2 + 3 * 4)
```

::right::

<v-clicks>

- Every browser ships a JavaScript **engine** (V8 in Chrome)
- **Node.js** runs the same language on servers (Week 6)
- The **Console** in DevTools is a playground: try code there
- Statements run **top to bottom**, one at a time

</v-clicks>

<p v-click class="prompt mt-4">Edit the code on the left and press <kbd>Ctrl</kbd>+<kbd>S</kbd> or the ▶ button to re-run.</p>

---
layout: two-cols-kicker
kicker: VARIABLES AND DATA TYPES
split: 1.2fr 1fr
---

# A variable is a labelled box for a value

::left::

```js {monaco-run}
const eventName = 'Makers in Motion' // string
let seatsLeft = 24                     // number
const isOpen = true                    // boolean
let promoCode                          // undefined
const sponsor = null                   // null (empty on purpose)

seatsLeft = seatsLeft - 1

console.log(eventName, seatsLeft, isOpen)
console.log(typeof seatsLeft, typeof promoCode, typeof sponsor)
```

::right::

| Keyword | Re-assign? | Use |
| --- | --- | --- |
| `const` | ✖ | **default choice** |
| `let` | ✔ | values that change |
| `var` | ✔ | legacy, avoid |

<p class="text-sm mt-3">Primitive types: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>undefined</code>, <code>null</code>, <code>bigint</code>, <code>symbol</code>. Everything else is an <strong>object</strong>.</p>

> `typeof null` is `"object"`, a famous 1995 bug that can never be fixed.

---
layout: two-cols-kicker
kicker: CONDITIONAL LOGIC
split: 1.2fr 1fr
---

# Make decisions with `if`, `else` and comparisons

::left::

```js {monaco-run} {height:'220px'}
const age = 17
const hasTicket = true

if (age >= 18 && hasTicket) {
  console.log('Welcome in!')
} else if (hasTicket) {
  console.log('Welcome, bring a guardian.')
} else {
  console.log('Please buy a ticket first.')
}

const label = seatsLeft => seatsLeft > 0 ? 'Book now' : 'Sold out'
console.log(label(3), '|', label(0))

console.log(1 == '1', 1 === '1') // loose vs strict
```

::right::

<v-clicks>

- Comparisons: `===` `!==` `>` `<` `>=` `<=`
- Combine: `&&` (and) `||` (or) `!` (not)
- **Always use `===`.** `==` converts types first, which causes surprises
- **Falsy** values: `false 0 '' null undefined NaN`. Everything else is truthy
- Ternary `cond ? a : b` for short either/or values

</v-clicks>

---
layout: two-cols-kicker
kicker: LOOPS
split: 1.2fr 1fr
---

# Loops repeat work so you don't have to

::left::

```js {monaco-run} {height:'190px'}
const workshops = ['Print', 'Sound', 'Space']

for (let i = 0; i < workshops.length; i++) {
  console.log(i + 1, workshops[i])
}

for (const name of workshops) {
  console.log('→', name.toUpperCase())
}

let tickets = 3
while (tickets > 0) {
  console.log('Selling ticket, left:', --tickets)
}
```

::right::

| Loop | When |
| --- | --- |
| `for (let i…)` | need the index / a count |
| `for…of` | every item in a list ✔ |
| `while` | until a condition changes |
| `.forEach / .map` | arrays (next slides) |

> `break` stops the loop. `continue` skips to the next round.

---
layout: two-cols-kicker
kicker: FUNCTIONS
split: 1.2fr 1fr
---

# Functions are reusable, named steps

::left::

```js {monaco-run}
// declaration
function priceWithFee(price, feePercent = 5) {
  return price + price * feePercent / 100
}

// arrow function
const formatNaira = amount => `₦${amount.toLocaleString()}`

const total = priceWithFee(12000)
console.log(formatNaira(total))
console.log(formatNaira(priceWithFee(12000, 10)))
```

::right::

<v-clicks>

- **Parameters** go in, a **return** value comes out
- Default values: `feePercent = 5`
- Functions are values: store them, pass them around
- Good functions do **one thing** and have a **clear name** (`priceWithFee`, not `doStuff`)
- No `return` → the function returns `undefined`

</v-clicks>

---
layout: two-cols-kicker
kicker: ARRAYS AND OBJECTS
split: 1.3fr 1fr
---

# Arrays hold lists, objects describe things

::left::

```js {monaco-run}
const workshops = [
  { title: 'Print your story', price: 8000, seats: 4 },
  { title: 'Build with sound', price: 12000, seats: 0 },
  { title: 'Shape a small space', price: 10000, seats: 9 },
]

const available = workshops.filter(w => w.seats > 0)
const titles = available.map(w => w.title)
const revenue = workshops.reduce((sum, w) => sum + w.price, 0)

console.log(titles)
console.log('Total list price:', revenue)
console.log(workshops[0].title, workshops.at(-1)?.seats)
```

::right::

| Method | Returns |
| --- | --- |
| `.map(fn)` | new array, transformed |
| `.filter(fn)` | new array, some items |
| `.find(fn)` | first match / `undefined` |
| `.reduce(fn, start)` | one combined value |
| `.includes(x)` | `true` / `false` |

<p class="text-sm mt-2">Objects: <code>obj.key</code> or <code>obj['key']</code>. Copy with spread: <code>{ ...obj, seats: 3 }</code>.</p>

---
layout: two-cols-kicker
kicker: SCOPE
split: 1.2fr 1fr
---

# Scope decides where a variable is visible

::left::

```js {monaco-run} {height:'220px'}
const site = 'Makers'            // global scope

function book(name) {
  const message = `${name} booked` // function scope
  if (true) {
    const temp = 'block only'      // block scope
    console.log(site, '|', message, '|', temp)
  }
  // console.log(temp) ← ReferenceError
}

book('Ada')

function counter() {
  let count = 0
  return () => ++count             // closure remembers count
}
const next = counter()
console.log(next(), next(), next())
```

::right::

<v-clicks>

- `let`/`const` live inside the nearest `{ }` **block**
- Inner code can see outer variables, **not the other way round**
- A **closure** is a function that remembers the variables around it, even after the outer function has finished
- Keep variables in the **smallest scope** that works

</v-clicks>

---
layout: two-cols-kicker
kicker: ERROR HANDLING
split: 1.2fr 1fr
---

# Expect things to go wrong, and handle them

::left::

```js {monaco-run} {height:'220px'}
function bookSeat(workshop) {
  if (workshop.seats <= 0) {
    throw new Error(`${workshop.title} is full`)
  }
  workshop.seats--
  return `Booked! ${workshop.seats} left`
}

const sound = { title: 'Build with sound', seats: 0 }

try {
  console.log(bookSeat(sound))
} catch (err) {
  console.log('Sorry:', err.message)
} finally {
  console.log('Booking attempt finished')
}
```

::right::

<v-clicks>

- `throw` signals a problem **you** detected
- `try` runs risky code; `catch` gets the error
- `finally` always runs (clean-up, hide spinners)
- Read error messages! **Type + message + line number** usually tell you exactly what broke

</v-clicks>

<p v-click class="text-sm mt-3">Common ones: <code>ReferenceError</code> (name doesn't exist) · <code>TypeError</code> (wrong kind of value, e.g. <code>undefined.title</code>) · <code>SyntaxError</code> (typo).</p>

---
layout: two-cols-kicker
kicker: INTRODUCTION TO ASYNCHRONOUS JAVASCRIPT
split: 1.2fr 1fr
---

# Some work finishes *later*

::left::

```js {monaco-run}
console.log('1. Order placed')

setTimeout(() => {
  console.log('3. Coffee ready ☕')
}, 1000)

console.log('2. Waiting… but not blocked')
```

<p class="prompt text-sm mt-3">Predict the output order <strong>before</strong> you run it.</p>

::right::

<v-clicks>

- JavaScript runs **one thing at a time**
- Slow work (timers, network, files) is handed off and its **callback** runs later
- Meanwhile your code keeps going, so the page stays responsive
- Next week: **Promises** and **async/await** make this readable

</v-clicks>

---
layout: two-cols-kicker
kicker: LIVE 07 / WORKSHOP BUDGET CALCULATOR
split: 1.3fr 1fr
---

# Put it all together

::left::

```js {monaco-run} {height:'220px'}
const cart = [
  { title: 'Print your story', price: 8000, qty: 2 },
  { title: 'Build with sound', price: 12000, qty: 1 },
]

function subtotal(items) {
  // TODO: return the sum of price * qty
}

function discount(amount) {
  // TODO: 10% off when amount is ₦25,000 or more
}

const before = subtotal(cart)
console.log({ before, after: discount(before) })
```

::right::

<v-clicks>

1. Implement `subtotal` with `reduce`
2. Implement `discount` with an `if`
3. `throw` an error if `qty` is negative, then `catch` it
4. **Stretch:** list only items over ₦10,000 using `filter` + `map`

</v-clicks>

---
kicker: RECAP / HOMEWORK
---

# You can now write real programs

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><h3>Data</h3>variables, types, arrays, objects</div>
  <div class="card"><h3>Logic</h3>conditions, loops</div>
  <div class="card"><h3>Structure</h3>functions, scope</div>
  <div class="card"><h3>Safety</h3>errors, async basics</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework
Model the **workshops on your Week 2 page** as an array of objects. Write functions to: list open workshops, total the prices, and find a workshop by title. Log the results.

</div>

<p class="mt-6 text-amber font-bold">Week 4 → connect this JavaScript to the page: DOM, events, fetch</p>
