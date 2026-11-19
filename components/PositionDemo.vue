<!--
  Shows the "relative parent, absolute child" rule: toggle the parent's
  position and watch the caption jump to the nearest positioned ancestor.
-->
<script setup lang="ts">
import { ref } from 'vue'
const parentRelative = ref(true)
const childPos = ref<'static' | 'relative' | 'absolute'>('absolute')
</script>

<template>
  <div class="pd">
    <div class="ctl">
      <label><input v-model="parentRelative" type="checkbox"> <code>.hero-art { position: relative }</code></label>
      <div class="btns">
        <span>.art-caption:</span>
        <button v-for="p in ['static', 'relative', 'absolute'] as const" :key="p" :class="{ on: childPos === p }" @click="childPos = p">{{ p }}</button>
      </div>
    </div>
    <div class="page">
      <span class="lbl">page (the nearest positioned ancestor if the parent isn't)</span>
      <div class="poster" :class="{ rel: parentRelative }">
        <span class="lbl">{{ parentRelative ? 'relative parent' : 'static parent' }}</span>
        POSTER
        <div
          class="caption"
          :style="{
            position: childPos,
            right: childPos === 'static' ? undefined : '-0.4rem',
            bottom: childPos === 'static' ? undefined : '-1rem',
          }"
        >
          A LITTLE SPARK
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pd { display: grid; gap: 0.8rem; }
.ctl { display: flex; gap: 1.5rem; align-items: center; font-size: 0.8rem; flex-wrap: wrap; }
.btns { display: flex; gap: 0.3rem; align-items: center; }
.btns span { font: 0.75rem 'Fira Code', monospace; color: var(--muted); }
button { font: 0.7rem 'Fira Code', monospace; padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--line); color: var(--muted); }
button.on { border-color: var(--amber); color: var(--amber); }
.page { position: relative; background: var(--panel); border: 1px dashed var(--line); border-radius: 16px; height: 17rem; padding: 1.6rem 2rem; }
.lbl { position: absolute; top: 0.4rem; left: 0.7rem; font-size: 0.6rem; letter-spacing: 0.08em; color: var(--muted); text-transform: uppercase; }
.poster { position: static; width: 14rem; height: 11rem; margin: 0.6rem 0 0 6rem; background: linear-gradient(135deg, var(--teal), var(--blue)); border-radius: 14px; display: grid; place-items: center; font-weight: 900; font-size: 1.2rem; color: var(--ink); }
.poster.rel { position: relative; outline: 2px solid var(--amber); outline-offset: 4px; }
.poster .lbl { color: var(--ink); }
.caption { background: var(--amber); color: var(--ink); font-weight: 800; font-size: 0.7rem; letter-spacing: 0.1em; padding: 0.4rem 0.8rem; border-radius: 8px; transition: all 0.3s; }
</style>
