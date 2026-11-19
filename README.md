<p align="center">
  <img src="public/brand/akanbi-divine.jpg" alt="Animated portrait of Divine-favour Akanbi" width="96" height="96">
</p>

<h1 align="center">Full-Stack Class Notes</h1>

<p align="center">
  <strong>From blank file to shipped product, in eight weeks.</strong><br>
  Interactive teaching slides by <a href="https://akanbi.dev"><strong>@theAkanbiDivine</strong></a>
</p>

---

These are the live-class slides for an intensive 8-week Software Engineering
programme. Students start with HTML, CSS and JavaScript, move on to React,
Node/Express and PostgreSQL, and finish by designing, building, deploying and
presenting a full-stack capstone of their own.

The deck is built with [Slidev](https://sli.dev), so it's code you can run
rather than static slides. Students edit HTML, CSS and JavaScript right on the
slide and see the result immediately. They can also drag a box-model slider,
toggle Flexbox and Grid properties, or check colour contrast as they go.

### What's inside

| Week | Topic | Students build |
| --- | --- | --- |
| 1 | The Web & HTML | a structured campaign landing page |
| 2 | CSS & Responsive Web | the same page, styled from phone to desktop |
| 3 | JavaScript Fundamentals | a small interactive app |
| 4 | JavaScript for the Web | an API-powered app (DOM, events, fetch) |
| 5 | React & Modern Frontend | a component-based React app |
| 6 | Backend & APIs | a REST API with Express.js |
| 7 | Databases, Auth & Full-Stack | PostgreSQL, hashed passwords, JWT, React ↔ API |
| 8 | Capstone & Shipping | their own project, deployed and demoed |

Every class follows the same rhythm: **concept → demonstration → guided build →
practice → Q&A/debugging**. Weekly homework feeds directly into the capstone.

## Run it

```bash
npm install
npm run dev        # http://localhost:3030  (presenter view: /presenter)
npm run build      # static site in dist/ (deploy to Netlify, Vercel, GitHub Pages…)
npm run preview    # serve dist/ locally on http://localhost:4173
```

> **Teaching from `npm run dev`?** The first time you open a slide with a
> runnable editor, Monaco takes ~25 s to load in dev mode (it is served as
> ~1,400 separate modules). Open the deck a minute early, or present from
> `npm run build && npm run preview`, where editors appear instantly.

### Deploy to Vercel

`vercel.json` already sets the build command, the `dist` output folder, and a
rewrite so slide URLs like `/12` work on refresh. Import the repo at
[vercel.com/new](https://vercel.com/new), leave the preset as **Other**, and
deploy. Every push to `main` redeploys automatically. From the terminal, use
`npx vercel --prod`.

Keys: <kbd>Space</kbd>/<kbd>→</kbd> next · <kbd>O</kbd> overview · <kbd>D</kbd> dark toggle ·
<kbd>G</kbd> go to slide. The pill at the top-right jumps to the course map or the current week.

## Layout

```
slides.md              course intro + `src:` imports of each week
pages/week-1..8.md     one file per week
layouts/
  default.vue          adds the small teal "kicker" label (frontmatter `kicker:`)
  two-cols-kicker.vue  title on top, then ::left:: / ::right:: columns
  week.vue             week opener with an auto-generated agenda
components/            interactive teaching widgets (see below)
global-top.vue         nav pill + footer ("WEEK 2 / CSS…   07 / 15")
setup/code-runners.ts  live HTML runner for ```html {monaco-run} blocks
setup/mermaid.ts       diagram colours · setup/shiki.ts code theme
public/demo/           the Makers in Motion class project (week-1 unstyled, week-2 final)
```

## Writing slides

```md
---
layout: two-cols-kicker
kicker: LIVE 07 / SOMETHING TO BUILD     # "LIVE…" kickers render as an amber pill
split: 1fr 1.3fr                          # optional column widths
---

# Slide title

::left::
Steps, bullets…

::right::
```html {monaco-run} {height:'150px'}
<h1>Editable, runs live</h1>
```
```

- **New week:** add `pages/week-9.md` starting with `layout: week`, `week: 9`,
  `topic`, `summary`, `chapterLabel`, then add a `src:` slide to `slides.md`.
  The course map, agenda, nav and footer pick it up automatically.
- **Hide a slide from the week agenda:** `agenda: false`.
- **Runnable code:** `js {monaco-run}` prints console output; `html {monaco-run}`
  renders a live page (HTML + `<style>` + `<script>`). Code-block options must be
  a *flat* object, e.g. `{height:'200px'}`; nested objects break Slidev's parser.
- **Long static code:** ```` ```js {*}{maxHeight:'300px'} ```` makes it scroll.

## Components

| Component | Used for |
| --- | --- |
| `<CourseMap/>`, `<WeekAgenda/>` | navigation, generated from frontmatter |
| `<RequestFlow :step="$clicks"/>` | URL → DNS → request → response → render (needs `clicks: 5`) |
| `<ElementAnatomy/>` | parts of an HTML element (hover) |
| `<SemanticCompare/>` | div soup vs landmarks, with a screen-reader toggle |
| `<ContrastCheck/>` | live WCAG contrast ratio |
| `<BoxModel/>` | sliders for padding / border / margin + box-sizing |
| `<FlexPlayground/>`, `<GridPlayground/>` | click properties, see CSS + result |
| `<PositionDemo/>` | relative parent / absolute child |
| `<ViewportDemo/>` | the real class project at 390 / 768 / 1200 px |
| `<BrowserFrame url src tab height scale>` | mock browser, with slot content or an iframe |

## Author

Designed and taught by **Divine-favour Akanbi** ([@theAkanbiDivine](https://akanbi.dev)).
Structure inspired by Oluwasetemi Ojo's [JavaScript class notes](https://github.com/Oluwasetemi/javascript-note).
