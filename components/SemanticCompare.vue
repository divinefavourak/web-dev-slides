<!--
  "Div soup" vs semantic landmarks. Click "What a screen reader finds" to show
  which boxes assistive technology can actually jump to.
-->
<script setup lang="ts">
import { ref } from 'vue'
const reader = ref(false)
</script>

<template>
  <div class="wrap">
    <div class="side">
      <h3 class="text-red">DIV SOUP</h3>
      <div class="page soup" :class="{ blind: reader }">
        <div class="blk">&lt;div&gt; &nbsp; &lt;div&gt;</div>
        <div class="blk small-txt">&lt;div&gt; &lt;div&gt; &lt;div&gt;</div>
        <div class="blk big">&lt;div&gt; title &lt;/div&gt;<div class="row"><div /><div /></div></div>
        <div class="blk small-txt">&lt;div&gt; footer &lt;/div&gt;</div>
      </div>
      <p class="cap">{{ reader ? 'Nothing to jump to: just text.' : 'It can look fine…' }}</p>
    </div>

    <div class="arrow">→</div>

    <div class="side">
      <h3 class="text-teal">SEMANTIC PAGE</h3>
      <div class="page sem" :class="{ lit: reader }">
        <div class="blk hd">header</div>
        <div class="blk nv">nav</div>
        <div class="blk mn">main<div class="row"><div>section</div><div>article</div></div></div>
        <div class="blk ft">footer</div>
      </div>
      <p class="cap">{{ reader ? 'Landmarks: banner, navigation, main, contentinfo.' : '…but the meaning is clearer.' }}</p>
    </div>
  </div>
  <div class="ctl">
    <button @click="reader = !reader">
      <span :class="reader ? 'i-carbon-view-off' : 'i-carbon-hearing'" />
      {{ reader ? 'Back to the visual view' : 'What a screen reader finds' }}
    </button>
  </div>
</template>

<style scoped>
.wrap { display: grid; grid-template-columns: 1fr auto 1fr; gap: 1.5rem; align-items: center; }
.side h3 { text-align: center; }
.arrow { font-size: 2rem; color: var(--amber); }
.page { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 0.8rem; display: grid; gap: 0.45rem; }
.blk { border-radius: 8px; padding: 0.45rem; text-align: center; font: 600 0.78rem 'Fira Code', monospace; background: var(--panel-2); color: var(--muted); transition: all 0.3s; }
.small-txt { font-size: 0.68rem; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; margin-top: 0.4rem; }
.row > div { min-height: 2.2rem; background: #1a3a4a; border-radius: 6px; font-size: 0.7rem; display: grid; place-items: center; font-family: Inter, sans-serif; color: var(--text); }
.sem .blk { font-family: Inter, sans-serif; color: var(--text); }
.sem .hd { background: #1f4a42; color: var(--teal); }
.sem .nv { color: var(--blue); }
.sem .mn { border: 1.5px solid var(--teal); text-align: left; color: var(--teal); }
.blind .blk { opacity: 0.25; filter: blur(1px); }
.lit .blk { box-shadow: 0 0 0 2px var(--amber); }
.cap { text-align: center; font-size: 0.85rem; margin-top: 0.5rem; min-height: 1.4em; }
.ctl { text-align: center; margin-top: 0.4rem; }
button { display: inline-flex; gap: 0.4rem; align-items: center; border: 1px solid var(--amber); color: var(--amber); border-radius: 999px; padding: 0.3rem 0.9rem; font-size: 0.8rem; font-weight: 700; }
button:hover { background: rgba(255, 191, 89, 0.12); }
</style>
