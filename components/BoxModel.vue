<!--
  Interactive box model, coloured like the DevTools box-model panel.
  Drag the sliders; flip box-sizing to see why `border-box` is easier.
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

const width = ref(160)
const padding = ref(20)
const border = ref(6)
const margin = ref(20)
const borderBox = ref(true)

const contentW = computed(() => (borderBox.value ? width.value - 2 * padding.value - 2 * border.value : width.value))
const renderedW = computed(() => contentW.value + 2 * padding.value + 2 * border.value)
const space = computed(() => renderedW.value + 2 * margin.value)
</script>

<template>
  <div class="bm">
    <div class="stage">
      <div class="margin" :style="{ padding: margin + 'px' }">
        <span class="tag">margin</span>
        <div class="border" :style="{ padding: border + 'px' }">
          <div class="padding" :style="{ padding: padding + 'px' }">
            <div class="content" :style="{ width: Math.max(contentW, 0) + 'px' }">
              {{ Math.max(contentW, 0) }}px
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ctl">
      <label><span>width</span><input v-model.number="width" type="range" min="120" max="260"><code>{{ width }}px</code></label>
      <label class="l-pad"><span>padding</span><input v-model.number="padding" type="range" min="0" max="40"><code>{{ padding }}px</code></label>
      <label class="l-bord"><span>border</span><input v-model.number="border" type="range" min="0" max="16"><code>{{ border }}px</code></label>
      <label class="l-marg"><span>margin</span><input v-model.number="margin" type="range" min="0" max="40"><code>{{ margin }}px</code></label>
      <label class="sizing">
        <input v-model="borderBox" type="checkbox">
        <code>box-sizing: {{ borderBox ? 'border-box' : 'content-box' }}</code>
      </label>
      <div class="math">
        <div>visible box = <strong>{{ renderedW }}px</strong> wide</div>
        <div>space taken = <strong>{{ space }}px</strong></div>
        <div class="hint">
          {{ borderBox ? 'width includes padding + border. What you set is what you get.' : 'width is content only; padding + border are added on top.' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bm { display: grid; grid-template-columns: 1.3fr 1fr; gap: 1.5rem; align-items: center; }
.stage { display: grid; place-items: center; min-height: 290px; }
.margin { position: relative; background: rgba(255, 191, 89, 0.22); border: 1px dashed var(--amber); transition: padding 0.15s; }
.tag { position: absolute; top: 2px; left: 6px; font-size: 0.6rem; letter-spacing: 0.1em; color: var(--amber); }
.border { background: #ffd98a; transition: padding 0.15s; }
.padding { background: rgba(47, 210, 183, 0.55); transition: padding 0.15s; }
.content { background: var(--blue); color: var(--ink); font: 700 0.8rem 'Fira Code', monospace; height: 54px; display: grid; place-items: center; transition: width 0.15s; }
.ctl { display: grid; gap: 0.45rem; font-size: 0.8rem; }
label { display: grid; grid-template-columns: 4.5rem 1fr 3.4rem; align-items: center; gap: 0.5rem; }
label span { font-weight: 700; }
label.l-pad span { color: var(--teal); }
label.l-bord span { color: #ffd98a; }
label.l-marg span { color: var(--amber); }
input[type='range'] { accent-color: var(--teal); }
.sizing { grid-template-columns: auto 1fr; margin-top: 0.3rem; }
.math { margin-top: 0.4rem; background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 0.6rem 0.8rem; line-height: 1.6; }
.hint { color: var(--muted); font-size: 0.75rem; }
</style>
