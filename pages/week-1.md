---
layout: week
week: 1
topic: The Web & HTML
summary: How the web works, semantic HTML, forms, accessibility, DevTools.
chapterLabel: WEEK 1 / HTML · YOUR FIRST WEBPAGE
kicker: WEEK 1 · A TWO-HOUR, HANDS-ON INTRODUCTION
project: A structured campaign landing page (no CSS yet)
---

# From blank file to real webpage

HTML gives a page its structure. You'll build it, inspect it and make it accessible.

<p class="text-amber font-bold mt-4">Today: structure → test → improve</p>

---
kicker: THE WEB, STEP BY STEP
clicks: 5
---

# How a webpage reaches your screen

<RequestFlow :step="$clicks" />

<p class="text-center mt-5">Your browser asks. A server answers. <em>HTML is one kind of page data in that response.</em></p>

<!--
Click through each step. Ask: "What do you think DNS is for?" before revealing.
-->

---
layout: two-cols-kicker
kicker: REQUEST ⇄ RESPONSE
split: 1.1fr 1fr
---

# Client and server have different jobs

::left::

<div class="card">

### Client / browser
1. **sends** a request: `GET /services`
2. **reads** the response
3. **draws** the page

</div>

<div class="card mt-4">

### Server / website
Receives the request, finds the resource and answers with a **status code** + data:
*"Here is the page you asked for."*

</div>

::right::

```http
GET /services HTTP/1.1
Host: makers.example
Accept: text/html
```

```http
HTTP/1.1 200 OK
Content-Type: text/html

<!doctype html><html>…
```

<div class="flex gap-2 mt-4">
  <span class="pill text-teal">200 OK</span>
  <span class="pill text-amber">404 NOT FOUND</span>
  <span class="pill text-red">500 SERVER ERROR</span>
</div>

---
layout: two-cols-kicker
kicker: LIVE 01 / GET READY TO BUILD
---

# Set up your tools

::left::

<div class="grid gap-3">
  <div class="card"><span class="step-num">01</span> <strong>Install VS Code</strong><br><span class="text-sm text-muted">code.visualstudio.com</span></div>
  <div class="card"><span class="step-num">02</span> <strong>Add Live Server</strong><br><span class="text-sm text-muted">Extensions → search "Live Server" → Install</span></div>
  <div class="card"><span class="step-num">03</span> <strong>Open your folder</strong><br><span class="text-sm text-muted">File → Open Folder → <code>my-first-page</code></span></div>
</div>

::right::

```html {*|1|3-5|7-9}
<!doctype html>
<html lang="en">
  <head>
    <title>First page</title>
  </head>
  <body>
    <h1>Hello, web!</h1>
  </body>
</html>
```

<div class="prompt mt-4">Create a folder. Open it. Save <code>index.html</code>. Right-click → <strong>Open with Live Server</strong>.</div>

---
kicker: OPENING TAG · ATTRIBUTE · CONTENT · CLOSING TAG
---

# HTML is made of elements

<ElementAnatomy class="mt-6" />

<p class="text-center mt-8">An element tells the browser <em>what this content means</em>, not how it looks.</p>

---
layout: two-cols-kicker
kicker: HEAD / BODY
---

# The page skeleton separates setup from content

::left::

```html {2-5|6-9}
<!doctype html>
<html lang="en">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>A first page.</p>
</body>
</html>
```

::right::

<BrowserFrame tab="My page" :height="180">
  <h1>Welcome</h1>
  <p>A first page.</p>
</BrowserFrame>

<div class="grid grid-cols-2 gap-3 mt-4 text-sm">
  <div class="card"><h3>head → tab</h3>Title, metadata, links to CSS. Not shown on the page.</div>
  <div class="card"><h3>body → page</h3>Everything the visitor actually sees.</div>
</div>

---
layout: two-cols-kicker
kicker: LIVE 02 / EDIT → SAVE → LOOK
split: 1fr 1.4fr
---

# Write your first page

::left::

Edit the code on the right. The preview updates as you type.

<v-clicks>

- Change the heading to your name
- Add a `<p>` saying what you're learning
- Add a `<ul>` with **three** things you like
- Read the result *aloud*: does it make sense without styling?

</v-clicks>

::right::

```html {monaco-run} {height:'150px'}
<h1>Welcome to my page</h1>
<p>I'm learning HTML today.</p>

<h2>Things I like</h2>
<ul>
  <li>Music</li>
  <li>Good food</li>
</ul>
```

---
kicker: GENERIC BOXES → MEANINGFUL LANDMARKS
---

# Semantic HTML gives a page a readable map

<SemanticCompare />

---
kicker: CONNECT · DESCRIBE · COMPARE
---

# Links, images and tables each have a job

<div class="grid grid-cols-3 gap-4 mt-2">
<div>

### Links · go somewhere

```html
<a href="/about">
  About us
</a>
```

<p class="text-sm">Write link text that makes sense on its own. Avoid <em>"click here"</em>.</p>

</div>
<div>

### Images · show something

```html
<img
  src="kite.jpg"
  alt="A red kite
       over the beach">
```

<p class="text-sm"><code>alt</code> describes the image for people who can't see it. Use <code>alt=""</code> for purely decorative images.</p>

</div>
<div>

### Tables · compare data

```html
<table>
  <tr>
    <th>Service</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Massage</td>
    <td>£40</td>
  </tr>
</table>
```

<p class="text-sm">Use tables for <strong>data</strong>, never for layout.</p>

</div>
</div>

<p class="text-center mt-2">Use the element that matches <em>the relationship in the information</em>.</p>

---
layout: two-cols-kicker
kicker: LABEL → INPUT → SUBMIT
---

# A form asks for information in clear steps

::left::

```html {1|2-3|5-6|8-9|11}
<form action="/contact" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" type="text">

  <label for="email">Email address</label>
  <input id="email" name="email" type="email">

  <label for="date">Preferred date</label>
  <input id="date" name="date" type="date">

  <button type="submit">Send request</button>
</form>
```

::right::

| Piece | Job |
| --- | --- |
| `label for` | names the field; clicking it focuses the input |
| `id` | connects the input to its label |
| `name` | the key the **server** receives |
| `type` | email / date / number → right keyboard + validation |

> Labels stay visible after you start typing. Placeholders don't, so never use a placeholder *instead of* a label.

---
layout: two-cols-kicker
kicker: LIVE 03 / LABEL EVERY FIELD
split: 1fr 1.4fr
---

# Build a contact form

::left::

<v-clicks>

1. Give every input a `<label>`
2. Match each `for` with an `id`
3. Add `required` to name and email
4. Try submitting it **empty**
5. Click a label: does the input get focus?

</v-clicks>

<p v-click class="text-sm mt-4">A browser can <em>validate</em>. A server must <em>receive</em>. We'll handle that side in Week 6.</p>

::right::

```html {monaco-run} {height:'150px'}
<form>
  <h2>Send a message</h2>
  <label for="name">Name</label><br>
  <input id="name" name="name"><br>

  <label>Email</label><br>
  <input type="email"><br><br>

  <button type="submit">Send request</button>
</form>
```

---
layout: two-cols-kicker
kicker: MEANING · ALTERNATIVES · KEYBOARD
---

# Accessibility lets more people use the page

::left::

<BrowserFrame url="services.local" :height="230">
  <p style="font-size:.7rem;font-weight:700;letter-spacing:.08em">HOME · SERVICES · CONTACT</p>
  <h1>A clear page title</h1>
  <p style="color:#50636d">A short introduction with useful context.</p>
  <p style="display:inline-block;background:#071a25;color:#f3efe6;padding:.4rem .9rem;border-radius:999px;font-weight:700;font-size:.8rem">Request a quote</p>
</BrowserFrame>

::right::

### What a screen reader can find

<v-clicks>

1. **Navigation**: links grouped by purpose (`<nav>`)
2. **Heading level 1**: one clear page title (`<h1>`)
3. **Image alternative**: `alt="A person at work"`
4. **Keyboard focus**: visible, in a logical order
5. **Contrast**: text easy to tell apart from its background

</v-clicks>

<div v-click class="prompt mt-3">A useful test: use the whole page <strong>without a mouse</strong>. <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd>, <kbd>Enter</kbd>.</div>

---
kicker: TRY IT / COLOUR CONTRAST
---

# Is this text readable enough?

<ContrastCheck />

<p class="text-sm mt-4 text-muted">WCAG AA asks for at least <strong>4.5:1</strong> for body text. Chrome DevTools shows the ratio when you inspect an element's colour.</p>

---
layout: two-cols-kicker
kicker: ELEMENTS · CONSOLE · NETWORK
---

# Developer tools show what the browser is doing

::left::

Open with <kbd>F12</kbd> or right-click → **Inspect**.

<div class="grid gap-2 mt-3">
  <div class="card"><h3>Elements</h3>The live HTML. Hover to highlight, double-click to edit.</div>
  <div class="card"><h3>Console</h3>Errors and messages. Your JavaScript goes here in Week 3.</div>
  <div class="card"><h3>Network</h3>Every file the page requested, and its status.</div>
</div>

::right::

### Network tab · after a refresh

| Name | Status | Type |
| --- | --- | --- |
| index.html | <span class="text-teal">200</span> | document |
| styles.css | <span class="text-teal">200</span> | stylesheet |
| logo.svg | <span class="text-red">404</span> | image |
| app.js | <span class="text-teal">200</span> | script |

<p class="text-sm">A <span class="text-red">404</span> here usually means a <strong>typo in a file path</strong>.</p>

---
layout: two-cols-kicker
kicker: LIVE 04 / ASSEMBLE THE PAGE
split: 1fr 1.15fr
---

# Build a campaign landing page

::left::

### Follow the page, top to bottom

<div class="grid gap-2 text-sm">
  <div class="card !py-2"><span class="step-num">1</span> <code>header</code>: logo + navigation</div>
  <div class="card !py-2"><span class="step-num">2</span> <code>main</code> / hero: campaign + clear next step</div>
  <div class="card !py-2"><span class="step-num">3</span> <code>section</code>: workshops (<code>article</code> each)</div>
  <div class="card !py-2"><span class="step-num">4</span> <code>section</code>: schedule table + signup form</div>
  <div class="card !py-2"><span class="step-num">5</span> <code>footer</code>: contact + final links</div>
</div>

<div class="prompt mt-3">Introduce the campaign. Give it a clear next step.</div>

::right::

<BrowserFrame url="makers-in-motion.local" src="/demo/week-1/index.html" :height="300" :scale="0.7" />

<p class="text-xs text-muted mt-2">Reference solution, unstyled on purpose: <a href="/demo/week-1/index.html" target="_blank">open it in a new tab</a>.</p>

---
kicker: RECAP / HOMEWORK / WEEK 2
---

# You built a page. Next, you'll shape it.

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><span class="step-num">01</span><h3>Structure</h3>HTML</div>
  <div class="card"><span class="step-num">02</span><h3>Preview</h3>Browser</div>
  <div class="card"><span class="step-num">03</span><h3>Check</h3>DevTools</div>
  <div class="card"><span class="step-num">04</span><h3>Improve</h3>You</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework
Make one small page about **a service or hobby**. Use a heading, paragraph, list, link and a **labelled form**. Then test it using only <kbd>Tab</kbd>.

</div>

<p class="mt-6 text-amber font-bold">Week 2 → CSS: colour, spacing, type and layout</p>
