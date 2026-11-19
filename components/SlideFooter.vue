<!--
  Footer on every slide (rendered from global-top.vue, because global-bottom
  sits underneath the opaque slide background). Like the PDF: "WEEK 2 / CSS + RESPONSIVE WEB      22 / 30".
  The label comes from the nearest preceding slide that sets `chapterLabel`.
  The counter is per week (slide 3 of that week), so it stays meaningful
  even when the full course is one long deck.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideNo, slides } = useNav()

const fm = (i: number) => (slides.value[i]?.meta?.slide as any)?.frontmatter ?? {}

const chapter = computed(() => {
  const here = currentSlideNo.value - 1
  let start = -1
  for (let i = here; i >= 0; i--) {
    if (fm(i).chapterLabel) { start = i; break }
  }
  if (start < 0) return null
  let end = slides.value.length - 1
  for (let i = start + 1; i < slides.value.length; i++) {
    if (fm(i).chapterLabel) { end = i - 1; break }
  }
  return { label: fm(start).chapterLabel as string, index: here - start + 1, total: end - start + 1 }
})

const hidden = computed(() => {
  const f = fm(currentSlideNo.value - 1)
  return f.layout === 'cover' || f.hideFooter
})
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <footer v-if="!hidden" class="slide-footer">
    <span>{{ chapter?.label ?? 'FULL-STACK SOFTWARE ENGINEERING' }}</span>
    <span v-if="chapter">{{ pad(chapter.index) }} / {{ pad(chapter.total) }}</span>
  </footer>
</template>

<style scoped>
.slide-footer {
  position: absolute;
  left: 3.2rem;
  right: 3.2rem;
  bottom: 1rem;
  display: flex;
  justify-content: space-between;
  border-top: 1px solid var(--line);
  padding-top: 0.55rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--muted);
  pointer-events: none;
}
</style>
