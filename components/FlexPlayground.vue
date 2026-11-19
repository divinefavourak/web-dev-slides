<!--
  Flexbox playground using the campaign page header (BRAND / NAVIGATION / CTA).
  Every button changes one property; the CSS on the left updates to match.
-->
<script setup lang="ts">
import { computed, reactive } from 'vue'

const opts = {
  'flex-direction': ['row', 'column'],
  'justify-content': ['flex-start', 'center', 'space-between', 'space-around', 'flex-end'],
  'align-items': ['stretch', 'flex-start', 'center', 'flex-end'],
  gap: ['0', '1rem', '2rem'],
} as const
type Key = keyof typeof opts

const s = reactive<Record<Key, string>>({
  'flex-direction': 'row',
  'justify-content': 'space-between',
  'align-items': 'center',
  gap: '0',
})
const style = computed(() => ({ display: 'flex', ...s }))
const css = computed(() =>
  ['.header-inner {', '  display: flex;', ...Object.entries(s).map(([k, v]) => `  ${k}: ${v};`), '}'].join('\n'),
)
</script>

<template>
  <div class="fp">
    <div>
      <pre class="css">{{ css }}</pre>
      <div v-for="(values, key) in opts" :key="key" class="row">
        <span class="k">{{ key }}</span>
        <div class="btns">
          <button v-for="v in values" :key="v" :class="{ on: s[key] === v }" @click="s[key] = v">{{ v }}</button>
        </div>
      </div>
    </div>
    <div class="box">
      <span class="axis">FLEX CONTAINER · main axis {{ s['flex-direction'] === 'row' ? '→' : '↓' }}</span>
      <div class="container" :style="style">
        <div class="item it-a">BRAND</div>
        <div class="item it-b">NAVIGATION</div>
        <div class="item it-c">JOIN</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fp { display: grid; grid-template-columns: 1fr 1.1fr; gap: 1.4rem; }
.css { font: 0.78rem/1.6 'Fira Code', monospace; color: var(--teal); background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 0.7rem 1rem; margin-bottom: 0.6rem; }
.row { display: grid; grid-template-columns: 7.2rem 1fr; gap: 0.4rem; align-items: center; margin-bottom: 0.35rem; }
.k { font: 0.7rem 'Fira Code', monospace; color: var(--muted); }
.btns { display: flex; flex-wrap: wrap; gap: 0.25rem; }
button { font: 0.65rem 'Fira Code', monospace; padding: 0.2rem 0.45rem; border-radius: 6px; border: 1px solid var(--line); color: var(--muted); }
button.on { border-color: var(--amber); color: var(--amber); background: rgba(255, 191, 89, 0.1); }
.box { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 0.8rem; }
.axis { font-size: 0.65rem; font-weight: 800; letter-spacing: 0.1em; color: var(--teal); }
.container { margin-top: 0.5rem; min-height: 15rem; border: 1.5px dashed var(--line); border-radius: 12px; padding: 0.6rem; transition: all 0.3s; }
.item { border-radius: 10px; padding: 0.7rem 1rem; font-weight: 800; font-size: 0.8rem; color: var(--ink); text-align: center; }
.it-a { background: var(--amber); }
.it-b { background: var(--blue); padding: 1.3rem 1rem; }
.it-c { background: var(--teal); }
</style>
