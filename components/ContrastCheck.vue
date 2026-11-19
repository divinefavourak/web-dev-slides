<!--
  Live WCAG contrast checker: pick text + background, see the ratio and
  whether it passes AA (4.5:1 normal text, 3:1 large text).
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

const fg = ref('#8ea6b2')
const bg = ref('#f3efe6')

function luminance(hex: string) {
  const n = hex.replace('#', '')
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
  const [r, g, b] = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = computed(() => {
  const [a, b] = [luminance(fg.value), luminance(bg.value)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
})
const presets = [
  ['#8ea6b2', '#f3efe6'],
  ['#071a25', '#f3efe6'],
  ['#ffbf59', '#ffffff'],
  ['#071a25', '#ffbf59'],
]
</script>

<template>
  <div class="cc">
    <div class="preview" :style="{ color: fg, background: bg }">
      <p class="big">Request a quote</p>
      <p>Two days of hands-on workshops and good company.</p>
    </div>
    <div class="panel">
      <label>Text <input v-model="fg" type="color"> <code>{{ fg }}</code></label>
      <label>Background <input v-model="bg" type="color"> <code>{{ bg }}</code></label>
      <div class="ratio">{{ ratio.toFixed(2) }}<small>:1</small></div>
      <div class="checks">
        <span :class="ratio >= 4.5 ? 'ok' : 'no'">{{ ratio >= 4.5 ? '✔' : '✖' }} AA normal text (4.5)</span>
        <span :class="ratio >= 3 ? 'ok' : 'no'">{{ ratio >= 3 ? '✔' : '✖' }} AA large text (3.0)</span>
        <span :class="ratio >= 7 ? 'ok' : 'no'">{{ ratio >= 7 ? '✔' : '✖' }} AAA normal text (7.0)</span>
      </div>
      <div class="presets">
        <button v-for="p in presets" :key="p.join()" :style="{ color: p[0], background: p[1] }" @click="fg = p[0]; bg = p[1]">Aa</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cc { display: grid; grid-template-columns: 1.2fr 1fr; gap: 1.2rem; }
.preview { border-radius: 16px; padding: 1.6rem; display: flex; flex-direction: column; justify-content: center; }
.preview p { color: inherit !important; margin: 0.3rem 0; }
.big { font-size: 1.8rem; font-weight: 800; }
.panel { background: var(--panel); border: 1px solid var(--line); border-radius: 16px; padding: 1rem; display: grid; gap: 0.5rem; }
label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: var(--muted); }
input[type='color'] { width: 2rem; height: 1.6rem; border: 0; background: none; }
.ratio { font-size: 2.6rem; font-weight: 900; line-height: 1; }
.ratio small { font-size: 1rem; color: var(--muted); }
.checks { display: grid; gap: 0.2rem; font-size: 0.78rem; }
.ok { color: var(--green); }
.no { color: var(--red); }
.presets { display: flex; gap: 0.4rem; }
.presets button { width: 2.2rem; height: 2.2rem; border-radius: 8px; font-weight: 800; border: 1px solid var(--line); }
</style>
