<!--
  Clickable map of all weeks. Built automatically from every slide that has
  `week:` + `summary:` in its frontmatter, so adding a week needs no edits here.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { slides, go } = useNav()

const weeks = computed(() =>
  slides.value
    .map((s) => ({ no: s.no, fm: (s.meta?.slide as any)?.frontmatter ?? {}, title: (s.meta?.slide as any)?.title }))
    .filter((s) => s.fm.week)
    .map((s) => ({ no: s.no, week: s.fm.week as number, topic: s.fm.topic ?? s.title, summary: s.fm.summary ?? '' })),
)
const accent = ['var(--amber)', 'var(--teal)', 'var(--blue)', 'var(--red)']
</script>

<template>
  <div class="map">
    <button v-for="(w, i) in weeks" :key="w.no" class="wk" @click="go(w.no)">
      <span class="num" :style="{ color: accent[Math.floor(i / 2) % accent.length] }">W{{ w.week }}</span>
      <span class="topic">{{ w.topic }}</span>
      <span class="summary">{{ w.summary }}</span>
    </button>
  </div>
</template>

<style scoped>
.map { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.7rem; }
.wk {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 0.8rem 0.9rem;
  min-height: 8.2rem;
  transition: border-color 0.15s, transform 0.15s;
}
.wk:hover { border-color: var(--teal); transform: translateY(-2px); }
.num { font: 800 0.8rem 'Fira Code', monospace; }
.topic { font-weight: 800; font-size: 0.95rem; line-height: 1.2; color: var(--text); }
.summary { font-size: 0.72rem; line-height: 1.4; color: var(--muted); }
</style>
