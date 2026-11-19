<!--
  Agenda for the week, generated from the slides that follow this one
  (up to the next `week:` slide). Live tasks are highlighted in amber.
  Hide a slide from the agenda with `agenda: false` in its frontmatter.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const { slides, go } = useNav()
const { $page } = useSlideContext()

const items = computed(() => {
  const out: { no: number; title: string; live: boolean }[] = []
  for (let i = $page.value; i < slides.value.length; i++) {
    const meta = (slides.value[i].meta?.slide as any) ?? {}
    const fm = meta.frontmatter ?? {}
    if (fm.week) break
    if (fm.agenda === false || !meta.title) continue
    out.push({ no: slides.value[i].no, title: meta.title, live: String(fm.kicker ?? '').toUpperCase().startsWith('LIVE') })
  }
  return out
})
</script>

<template>
  <ol class="agenda" :class="{ dense: items.length > 9 }">
    <li v-for="(it, i) in items" :key="it.no" :class="{ live: it.live }" @click="go(it.no)">
      <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
      <span class="t">{{ it.title }}</span>
    </li>
  </ol>
</template>

<style scoped>
.agenda {
  list-style: none;
  margin: 0;
  padding: 0.6rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  display: grid;
  gap: 1px;
}
li {
  margin: 0 !important;
  display: flex;
  gap: 0.6rem;
  align-items: baseline;
  padding: 0.28rem 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.8rem;
  line-height: 1.3;
}
.dense li { font-size: 0.7rem; padding: 0.18rem 0.5rem; }
li:hover { background: var(--panel-2); }
.n { font: 700 0.68rem 'Fira Code', monospace; color: var(--muted); }
.t { color: #d6e0e4; }
li.live .t, li.live .n { color: var(--amber); font-weight: 700; }
</style>
