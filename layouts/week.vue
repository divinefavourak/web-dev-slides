<!--
  Week opener. Frontmatter:
    layout: week
    week: 1
    kicker: A TWO-HOUR, HANDS-ON INTRODUCTION
    project: What students build this week
  The slot holds the big title + intro; the agenda is generated automatically
  from every slide until the next `week:` slide.
-->
<script setup lang="ts">
defineProps<{ week: number; kicker?: string; project?: string }>()
</script>

<template>
  <div class="slidev-layout week-cover">
    <div class="left">
      <p class="kicker">{{ kicker ?? 'WEEK ' + week }}</p>
      <div class="title"><slot /></div>
      <p v-if="project" class="project"><span>WHAT WE BUILD</span>{{ project }}</p>
    </div>
    <div class="right">
      <div class="big-num">{{ String(week).padStart(2, '0') }}</div>
      <WeekAgenda />
    </div>
  </div>
</template>

<style scoped>
.week-cover {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 2.5rem;
  align-items: center;
}
.title :deep(h1) {
  font-size: 2.9rem;
  border: 0;
  padding: 0;
  margin-bottom: 1rem;
  line-height: 1.08;
}
.title :deep(p) { font-size: 1.15rem; color: #c9d6dc; }
.project {
  margin-top: 1.6rem;
  color: var(--amber) !important;
  font-weight: 700;
}
.project span {
  display: block;
  font-size: 0.65rem;
  letter-spacing: 0.14em;
  color: var(--teal);
  margin-bottom: 0.2rem;
}
.right { position: relative; }
.big-num {
  position: absolute;
  top: -5.2rem;
  left: 0;
  font-size: 6rem;
  font-weight: 900;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--line);
  user-select: none;
}
</style>
