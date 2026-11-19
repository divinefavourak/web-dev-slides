<!--
  Grid playground with the workshop cards. Try the auto-fit option to show
  a responsive grid with no media query at all.
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

const cols = ref('repeat(3, minmax(0, 1fr))')
const gap = ref('1rem')
const presets = [
  '1fr',
  'repeat(2, minmax(0, 1fr))',
  'repeat(3, minmax(0, 1fr))',
  '2fr 1fr 1fr',
  'repeat(auto-fit, minmax(9rem, 1fr))',
]
const cards = ['Print your story', 'Build with sound', 'Shape a small space', 'Bind a zine', 'Light & shadow', 'Open studio']
const css = computed(() => `.workshop-grid {\n  display: grid;\n  gap: ${gap.value};\n  grid-template-columns:\n    ${cols.value};\n}`)
</script>

<template>
  <div class="gp">
    <div>
      <pre class="css">{{ css }}</pre>
      <span class="k">grid-template-columns</span>
      <div class="btns">
        <button v-for="p in presets" :key="p" :class="{ on: cols === p }" @click="cols = p">{{ p }}</button>
      </div>
      <span class="k">gap</span>
      <div class="btns">
        <button v-for="g in ['0', '0.5rem', '1rem', '2rem']" :key="g" :class="{ on: gap === g }" @click="gap = g">{{ g }}</button>
      </div>
    </div>
    <div class="grid" :style="{ gridTemplateColumns: cols, gap }">
      <div v-for="(c, i) in cards" :key="c" class="card-w">
        <span>{{ String(i + 1).padStart(2, '0') }}</span>
        {{ c }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.gp { display: grid; grid-template-columns: 0.9fr 1.2fr; gap: 1.4rem; align-items: start; }
.css { font: 0.78rem/1.6 'Fira Code', monospace; color: var(--teal); background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 0.7rem 1rem; margin-bottom: 0.6rem; }
.k { display: block; font: 0.7rem 'Fira Code', monospace; color: var(--muted); margin: 0.5rem 0 0.25rem; }
.btns { display: flex; flex-wrap: wrap; gap: 0.25rem; }
button { font: 0.65rem 'Fira Code', monospace; padding: 0.2rem 0.45rem; border-radius: 6px; border: 1px solid var(--line); color: var(--muted); }
button.on { border-color: var(--amber); color: var(--amber); background: rgba(255, 191, 89, 0.1); }
.grid { display: grid; background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 0.8rem; transition: all 0.3s; }
.card-w { background: var(--cream); color: var(--ink); border-radius: 10px; padding: 0.7rem; font-weight: 700; font-size: 0.8rem; min-height: 4.6rem; }
.card-w span { display: block; font: 800 0.7rem 'Fira Code', monospace; color: #c27c0e; margin-bottom: 0.2rem; }
</style>
