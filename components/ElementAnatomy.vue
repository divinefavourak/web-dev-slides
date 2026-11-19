<!--
  <a href="/about">About</a> split into its four parts.
  Hover a part (or its label) to highlight both.
-->
<script setup lang="ts">
import { ref } from 'vue'

const parts = [
  { key: 'open', code: '<a', label: 'OPENING TAG', note: 'which element', color: 'var(--teal)' },
  { key: 'attr', code: ' href="/about">', label: 'ATTRIBUTE', note: 'extra information', color: 'var(--amber)' },
  { key: 'content', code: 'About', label: 'CONTENT', note: 'what people see', color: 'var(--blue)' },
  { key: 'close', code: '</a>', label: 'CLOSING TAG', note: 'where it ends', color: 'var(--red)' },
]
const active = ref<string | null>(null)
</script>

<template>
  <div class="anatomy">
    <pre class="code"><span
      v-for="p in parts" :key="p.key"
      :style="{ color: p.color }"
      :class="{ dim: active && active !== p.key }"
      @mouseenter="active = p.key" @mouseleave="active = null"
    >{{ p.code }}</span></pre>
    <div class="labels">
      <div
        v-for="p in parts" :key="p.key" class="lbl"
        :style="{ borderColor: p.color }"
        :class="{ dim: active && active !== p.key }"
        @mouseenter="active = p.key" @mouseleave="active = null"
      >
        <strong :style="{ color: p.color }">{{ p.label }}</strong>
        <span>{{ p.note }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.code {
  font: 600 2.4rem 'Fira Code', monospace;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 1.4rem 2rem;
  text-align: center;
  white-space: pre;
}
.labels { margin-top: 1.2rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8rem; }
.lbl { border-top: 3px solid; padding-top: 0.5rem; display: flex; flex-direction: column; gap: 0.2rem; }
.lbl strong { font-size: 0.75rem; letter-spacing: 0.12em; }
.lbl span { font-size: 0.85rem; color: var(--muted); }
.dim { opacity: 0.25; transition: opacity 0.2s; }
span, .lbl { transition: opacity 0.2s; cursor: default; }
</style>
