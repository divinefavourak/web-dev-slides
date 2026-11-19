<!--
  Top-right bar on every slide, plus the slide footer:
  - brand chip: avatar + @theAkanbiDivine (shown in exports too)
  - nav pill: [list] course map, [book] current week's opener (hidden in print)
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import SlideFooter from './components/SlideFooter.vue'

const { currentSlideNo, slides, go, isPrintMode } = useNav()
const fm = (i: number) => (slides.value[i]?.meta?.slide as any)?.frontmatter ?? {}

const weekSlide = computed(() => {
  for (let i = currentSlideNo.value - 1; i >= 0; i--) {
    if (fm(i).week) return { no: i + 1, week: fm(i).week as number }
  }
  return null
})
const onMap = computed(() => fm(currentSlideNo.value - 1).routeAlias === 'course-map')
const avatar = `${import.meta.env.BASE_URL}brand/akanbi-divine.jpg`
</script>

<template>
  <SlideFooter />
  <div class="top-bar">
    <a class="brand" href="https://akanbi.dev" target="_blank" rel="noopener" title="akanbi.dev">
      <img :src="avatar" alt="" width="22" height="22">
      <span>@theAkanbiDivine</span>
    </a>
    <nav v-if="!isPrintMode" class="top-nav" aria-label="Course navigation">
      <button :disabled="onMap" title="Course map" aria-label="Go to the course map" @click="go('course-map')">
        <span class="i-carbon-list-boxes" aria-hidden="true" />
      </button>
      <button
        v-if="weekSlide"
        :disabled="currentSlideNo === weekSlide.no"
        :title="`Week ${weekSlide.week} overview`"
        :aria-label="`Go to the week ${weekSlide.week} overview`"
        @click="go(weekSlide.no)"
      >
        <span class="i-carbon-book" aria-hidden="true" />
        <small>W{{ weekSlide.week }}</small>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.top-bar {
  position: absolute;
  top: 0.7rem;
  right: 0.9rem;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 6px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 3px 11px 3px 3px;
  border-radius: 999px;
  background: rgba(13, 34, 48, 0.75);
  border: 1px solid var(--line);
  backdrop-filter: blur(6px);
  color: var(--text);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: border-color 0.2s;
}
.brand:hover { border-color: var(--teal); }
.brand img {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--amber);
}
.top-nav {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: rgba(13, 34, 48, 0.75);
  border: 1px solid var(--line);
  backdrop-filter: blur(6px);
  opacity: 0.45;
  transition: opacity 0.2s;
}
.top-nav:hover { opacity: 1; }
button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-radius: 999px;
  color: var(--text);
  font-size: 0.85rem;
}
button:hover:not(:disabled) { background: var(--panel-2); color: var(--teal); }
button:disabled { opacity: 0.35; cursor: default; }
small { font-size: 0.6rem; font-weight: 800; letter-spacing: 0.08em; }
</style>
