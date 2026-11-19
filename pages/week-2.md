---
layout: week
week: 2
topic: CSS & Responsive Web
summary: Selectors, box model, Flexbox, Grid, positioning, mobile-first.
chapterLabel: WEEK 2 / CSS + RESPONSIVE WEB
kicker: WEEK 2 · THE SAME PAGE, A NEW LAYER
project: Makers in Motion, styled and responsive from phone to desktop
---

# CSS makes our campaign page usable at every size

Same HTML from Week 1. Now we add colour, space and layout, and make it work on a 390px phone and a 1200px laptop.

---
layout: two-cols-kicker
kicker: HTML + CSS / ONE BROWSER PAGE
---

# The browser combines structure and style

::left::

```html {2-3}
<head>
  <link rel="stylesheet"
        href="styles.css">
</head>
<body>
  <h1>Make something</h1>
</body>
```
<p class="text-sm"><code>index.html</code> says <em>what</em> things are.</p>

::right::

```css
h1 {
  color: #071a25;
  font-size: 4rem;
}
/* same content, new look */
```
<p class="text-sm"><code>styles.css</code> says <em>how</em> they look.</p>

<BrowserFrame url="makers.local" :height="90">
  <h1 style="font-size:2.4rem;color:#071a25">Make something</h1>
</BrowserFrame>

---
layout: two-cols-kicker
kicker: CSS FUNDAMENTALS / RULE ANATOMY
split: 1.3fr 1fr
---

# A CSS rule chooses an element and sets properties

::left::

```html {monaco-run} {height:'150px'}
<style>
  :root { --amber: #ffbf59; }

  .hero-copy em {
    color: var(--amber);
    font-style: normal;
  }
</style>
<div class="hero-copy" style="background:#071a25;color:#f3efe6;padding:1rem;font:700 2rem sans-serif">
  Make something <em>together.</em>
</div>
```

::right::

| Part | Example | Job |
| --- | --- | --- |
| **Selector** | `.hero-copy em` | which HTML gets styled |
| **Property** | `color` | what you change |
| **Value** | `var(--amber)` | how it changes |

<p class="prompt mt-3 text-sm">Change <code>--amber</code> in <code>:root</code> and watch the highlight colour update.</p>

---
layout: two-cols-kicker
kicker: SELECTORS / STYLING
---

# Selectors connect CSS rules to HTML

::left::

```html {1|2|3}
<section class="workshops">
  <article class="workshop-card">
    <h3>Print your story</h3>
  </article>
</section>
```

```css {1|2|3}
.workshops { … }
.workshop-card { … }
.workshop-card h3 { … }
```

::right::

| Selector | Matches | Weight |
| --- | --- | --- |
| `h3` | every h3 | <span class="text-muted">0-0-1</span> |
| `.workshop-card` | class | <span class="text-teal">0-1-0</span> |
| `.workshop-card h3` | h3 *inside* a card | <span class="text-teal">0-1-1</span> |
| `#signup` | one id | <span class="text-amber">1-0-0</span> |

<p class="text-sm mt-2">When two rules disagree, the <strong>more specific</strong> one wins. If they tie, the one written <strong>later</strong> wins. That's the <em>cascade</em>.</p>

> Prefer classes. They're reusable and keep specificity low.

---
kicker: BOX MODEL / SPACE
---

# Every element has content, padding, border and margin

<BoxModel />

<p class="text-sm text-muted mt-2">Most projects start with <code>*, *::before, *::after { box-sizing: border-box; }</code> so widths behave predictably.</p>

---
layout: two-cols-kicker
kicker: LIVE 05 / FIRST CSS PASS
split: 1.3fr 1fr
---

# Style the campaign hero

::left::

```html {monaco-run} {height:'150px'}
<style>
  :root { --navy: #071a25; --amber: #ffbf59; --cream: #f3efe6; }
  body {
    background: var(--navy);
    color: var(--cream);
    font-family: system-ui, sans-serif;
    padding: 1rem;
  }
  h1 { font-size: clamp(2.2rem, 11vw, 4.5rem); line-height: 1; }
  em { color: var(--amber); font-style: normal; }
</style>
<h1>Make something <em>together.</em></h1>
<p>A weekend for curious makers.</p>
<a href="#">Explore</a>
```

::right::

<v-clicks>

1. Set colours with **custom properties**
2. Pick a readable font + line-height
3. Size the heading with `clamp(min, ideal, max)`
4. Style the **Explore** link as a button: `padding`, `border-radius`, `background`

</v-clicks>

<p v-click class="text-sm mt-4"><code>clamp()</code> grows the heading with the screen but never past the limits you set.</p>

---
kicker: FLEXBOX / ONE DIMENSION
---

# Flexbox arranges items along one axis

<FlexPlayground />

<p class="text-sm text-muted mt-2">Try: change <code>space-between</code> to <code>center</code>, then add <code>gap</code>. Switch to <code>column</code> and watch which property now controls what.</p>

---
kicker: CSS GRID / TWO DIMENSIONS
---

# Grid arranges workshop cards in columns

<GridPlayground />

<p class="text-sm text-muted mt-3"><code>1fr</code> = one share of the free space. <code>minmax(0, 1fr)</code> stops long words from stretching a column. <code>auto-fit</code> is responsive with no media query.</p>

---
kicker: POSITIONING / LAYERING
---

# Positioning places the small caption over the poster

<PositionDemo />

<p class="text-sm mt-3">An <code>absolute</code> child is placed relative to its nearest <strong>positioned</strong> ancestor. Untick the parent and watch the caption move to the page instead.</p>

---
kicker: RESPONSIVE DESIGN / SAME CONTENT
---

# One page can adapt to narrow and wide screens

<ViewportDemo />

<p class="text-center text-sm mt-2">Check text, navigation, cards and form controls at <strong>both</strong> sizes.</p>

---
layout: two-cols-kicker
kicker: MOBILE FIRST / BASE THEN ENHANCE
---

# Mobile-first CSS begins with one clear column

::left::

```css {1-4|6-11}
.hero-layout {
  display: grid;
  gap: 3rem;
}

@media (min-width: 48rem) {
  .hero-layout {
    grid-template-columns:
      1.1fr 0.9fr;
  }
}
```

::right::

<div class="flex gap-3 items-end mt-2">
  <div class="card text-center" style="width:7rem"><h3>BASE</h3><div style="height:5rem;background:var(--panel-2);border-radius:8px"></div><div style="height:3rem;background:var(--panel-2);border-radius:8px;margin-top:6px"></div></div>
  <div class="text-amber font-bold">→ 48rem →</div>
  <div class="card text-center flex-1"><h3>ENHANCED</h3><div class="grid grid-cols-[1.1fr_0.9fr] gap-2"><div style="height:5rem;background:var(--panel-2);border-radius:8px"></div><div style="height:5rem;background:var(--panel-2);border-radius:8px"></div></div></div>
</div>

<v-clicks>

- Write the **simplest** layout first. Phones get it for free.
- Add a `min-width` breakpoint when the **content** has room, not for a specific device.
- `48rem` = 768px at the default font size.

</v-clicks>

---
kicker: BASIC UI PRINCIPLES / CLARITY
---

# Good styling makes the next step easy to see

<BrowserFrame url="makers-in-motion.local" :height="200">
  <div style="display:flex;justify-content:space-between;font-size:.7rem;font-weight:800;letter-spacing:.1em"><span>MAKERS IN MOTION</span><span style="color:#b06f00">JOIN THE LIST</span></div>
  <h1 style="font-size:2.2rem;margin-top:.8rem">Make something together.</h1>
  <p style="color:#50636d">Two days of hands-on workshops and good company.</p>
  <span style="display:inline-block;background:#ffbf59;padding:.45rem 1rem;border-radius:999px;font-weight:800;font-size:.75rem">EXPLORE WORKSHOPS</span>
</BrowserFrame>

<div class="grid grid-cols-3 gap-3 mt-5">
  <div class="card" v-click><span class="step-num">1</span><h3>Clear heading</h3><span class="text-sm">One message, biggest thing on screen.</span></div>
  <div class="card" v-click><span class="step-num">2</span><h3>Readable contrast</h3><span class="text-sm">4.5:1 or better. Check it in DevTools.</span></div>
  <div class="card" v-click><span class="step-num">3</span><h3>Visible action</h3><span class="text-sm">The button looks like a button and stands out.</span></div>
</div>

---
layout: two-cols-kicker
kicker: LIVE 06 / COMPLETE THE PROJECT
split: 1fr 1.25fr
---

# Make the campaign page responsive

::left::

<div class="grid gap-2 text-sm">
  <div class="card !py-2"><span class="step-num">01</span> <strong>Set colours and type</strong><br><span class="text-muted">body, headings, custom properties</span></div>
  <div class="card !py-2"><span class="step-num">02</span> <strong>Add spacing and cards</strong><br><span class="text-muted">container, box model, workshop cards</span></div>
  <div class="card !py-2"><span class="step-num">03</span> <strong>Arrange sections</strong><br><span class="text-muted">Flexbox for header, Grid for content</span></div>
  <div class="card !py-2"><span class="step-num">04</span> <strong>Adapt at 48rem</strong><br><span class="text-muted">media query, phone to desktop</span></div>
</div>

::right::

<BrowserFrame url="makers-in-motion.local" src="/demo/makers-in-motion/index.html" :height="290" :scale="0.6" />

<p class="text-xs text-muted mt-2">Finished reference: <a href="/demo/makers-in-motion/index.html" target="_blank">index.html</a> · <a href="/demo/makers-in-motion/styles.css" target="_blank">styles.css</a></p>

---
layout: two-cols-kicker
kicker: DEVTOOLS / TEST THE LAYOUT
---

# Inspect, resize and fix what the browser shows

::left::

Toggle the device toolbar: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>, then set <strong>390 × 844</strong>.

```css
/* Elements → Styles panel */
.workshop-grid {
  display: grid;      /* grid badge appears */
  gap: 1rem;
}
```

<p class="text-sm">Click the <span class="pill text-teal" style="font-size:.6rem">grid</span> / <span class="pill text-teal" style="font-size:.6rem">flex</span> badge in Elements to draw the layout lines. The <strong>Computed</strong> tab shows the box model.</p>

::right::

### Check before you ship

<v-clicks>

- [ ] No sideways scrolling at 390px
- [ ] Text is readable and has enough contrast
- [ ] Links and form fields show focus with <kbd>Tab</kbd>
- [ ] Cards stack on phones, form columns on desktop
- [ ] No red 404s in the Network tab

</v-clicks>

---
kicker: RECAP / PRACTICE / NEXT STEP
---

# You can now structure and style a real page

<div class="grid grid-cols-4 gap-3 mt-4">
  <div class="card"><span class="step-num">01</span><h3>HTML</h3>Structure</div>
  <div class="card"><span class="step-num">02</span><h3>CSS</h3>Appearance</div>
  <div class="card"><span class="step-num">03</span><h3>Layout</h3>Flex + Grid</div>
  <div class="card"><span class="step-num">04</span><h3>Test</h3>Responsive</div>
</div>

<div class="card mt-6" style="border-color: var(--amber)">

### Homework
Change **one section** of your page. Test it at phone and desktop sizes, then write 2–3 sentences **explaining your CSS choice**.

</div>

<p class="mt-6 text-amber font-bold">Week 3 → JavaScript: make the page respond</p>
