---
theme: default
title: Full-Stack Class Notes
titleTemplate: '%s · @theAkanbiDivine'
author: '@theAkanbiDivine'
info: |
  ## Full-Stack Software Engineering — Class Notes
  An intensive 8-week programme: HTML, CSS and JavaScript, then React,
  Node/Express, PostgreSQL and a capstone you design yourself.
colorSchema: dark
fonts:
  sans: Inter
  mono: Fira Code
  weights: '400,600,700,800,900'
highlighter: shiki
lineNumbers: true
monaco: true
mdc: true
transition: slide-left
drawings:
  persist: false
download: false
exportFilename: web-dev-class-notes
selectable: true
layout: cover
class: course-cover
hideFooter: true
---

<div class="grid grid-cols-[1.1fr_1fr] gap-12 items-center h-full">
<div>

<p class="kicker">8 WEEKS · 16 LIVE CLASSES · ONE PROJECT AT A TIME</p>

# From blank file<br>to shipped product

Full-Stack Software Engineering: HTML, CSS and JavaScript first, then React, Node/Express, PostgreSQL, and a capstone you design yourself.

<div class="flex gap-2 items-center mt-6 text-sm">
  <span class="pill text-amber">HTML</span><span class="text-muted">→</span>
  <span class="pill text-teal">CSS</span><span class="text-muted">→</span>
  <span class="pill text-blue">JS</span><span class="text-muted">→</span>
  <span class="pill text-red">REACT</span><span class="text-muted">→</span>
  <span class="pill text-teal">API + DB</span>
</div>

<div class="byline mt-8">
  <img src="/brand/akanbi-divine.jpg" alt="Animated portrait of Divine-favour Akanbi" width="44" height="44">
  <div>
    <strong>@theAkanbiDivine</strong>
    <span>Divine-favour Akanbi · <a href="https://akanbi.dev" target="_blank">akanbi.dev</a></span>
  </div>
  <p class="text-amber font-bold" @click="$slidev.nav.next" style="cursor:pointer">
    Press <kbd>space</kbd> to start →
  </p>
</div>

</div>
<div>

<BrowserFrame url="your-first-page.local" :height="250">
  <p style="font-size:.75rem;font-weight:700;letter-spacing:.08em;color:#50636d">HOME / ABOUT / CONTACT</p>
  <h1>A page with a point of view.</h1>
  <p style="color:#50636d">A clear headline, a helpful introduction, and a next step.</p>
</BrowserFrame>

</div>
</div>

<style>
.course-cover { padding: 2.5rem 3.5rem; }
.course-cover > div > div:first-child h1 { font-size: 3.2rem !important; border: 0 !important; line-height: 1.05; }
.byline { display: flex; align-items: center; gap: 0.8rem; }
.byline img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid var(--amber); }
.byline div { display: flex; flex-direction: column; line-height: 1.3; }
.byline strong { font-size: 0.95rem; }
.byline span { font-size: 0.75rem; color: var(--muted); }
.byline p { margin: 0 0 0 auto !important; white-space: nowrap; }
</style>

<!--
Welcome everyone. Set expectations: this is practical. You'll write code in every class.
-->

---
routeAlias: course-map
kicker: COURSE MAP
---

# Eight weeks, one skill at a time

<CourseMap />

<p class="mt-4 text-sm text-muted">Click a week to jump to it. The <span class="i-carbon-list-boxes inline-block" /> button (top-right) always brings you back here.</p>

---
kicker: HOW EVERY CLASS RUNS
---

# Less lecture, more building

<div class="grid grid-cols-5 gap-3 mt-6">
  <div v-for="(s, i) in [
    ['Concept', 'The idea, in plain words', 'i-carbon-idea'],
    ['Demonstration', 'Watch it built live', 'i-carbon-screen'],
    ['Guided build', 'Build it together, step by step', 'i-carbon-collaborate'],
    ['Practice', 'Your turn, on your own', 'i-carbon-code'],
    ['Q&A / debugging', 'Fix what broke, ask anything', 'i-carbon-debug'],
  ]" :key="s[0]" v-click="i + 1" class="card">
    <span class="step-num">0{{ i + 1 }}</span>
    <div :class="s[2]" class="text-3xl text-teal my-2" />
    <h3>{{ s[0] }}</h3>
    <p class="text-sm">{{ s[1] }}</p>
  </div>
</div>

<blockquote v-click class="mt-8">
Most of each session is spent writing, debugging and reasoning about code. The homework feeds directly into your final project.
</blockquote>

---
layout: two-cols-kicker
kicker: TOOLS / SET UP ONCE
---

# What you need on your laptop

::left::

### Editor + browser
- **VS Code** with the *Live Server* extension
- **Google Chrome** (or any Chromium browser) and its DevTools

### Runtime + packages
- **Node.js** (LTS) and **npm**

### Version control
- **Git** and a **GitHub** account

::right::

### Later in the course
- **React**: Week 5
- **Express.js**: Week 6
- **PostgreSQL**: Week 7
- **Postman / Bruno** to test APIs
- **Vercel / Render** to deploy

> No prior experience needed. You need a laptop, reliable internet, and time to practise between classes.

---
layout: two-cols-kicker
kicker: WHAT YOU'LL BUILD
split: 1fr 1fr
---

# Every week adds to your final project

::left::

<v-clicks>

1. HTML/CSS webpage
2. Responsive frontend project
3. JavaScript interactive application
4. API-powered JavaScript application
5. React application
6. REST API with Express.js
7. Database-backed application
8. Authentication system
9. **Final full-stack capstone**

</v-clicks>

::right::

<div class="card" v-click>

### The capstone is yours

You get a general **problem or theme**, not a fixed spec. You find a problem, propose a solution, design it, build the frontend and backend, add a database and auth where it makes sense, then **present it**, hackathon-style.

</div>

<div class="card mt-4" v-click>

### How you're assessed
Weekly assignments · coding exercises · short technical checks · project milestones · code quality · participation · capstone + demo

</div>

---
src: ./pages/week-1.md
---

---
src: ./pages/week-2.md
---

---
src: ./pages/week-3.md
---

---
src: ./pages/week-4.md
---

---
src: ./pages/week-5.md
---

---
src: ./pages/week-6.md
---

---
src: ./pages/week-7.md
---

---
src: ./pages/week-8.md
---
