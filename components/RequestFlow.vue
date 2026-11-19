<!--
  URL → DNS → REQUEST → RESPONSE → RENDER, one step lit per click.
  Usage (slide needs `clicks: 5`):   <RequestFlow :step="$clicks" />
-->
<script setup lang="ts">
withDefaults(defineProps<{ step?: number }>(), { step: 5 })

const steps = [
  { t: 'URL', d: 'You type an address', ex: 'makers.example/workshops' },
  { t: 'DNS', d: 'Find the server', ex: 'makers.example → 93.184.216.34' },
  { t: 'REQUEST', d: 'Ask for a page', ex: 'GET /workshops' },
  { t: 'RESPONSE', d: 'Server sends data', ex: '200 OK + HTML' },
  { t: 'RENDER', d: 'Browser draws it', ex: 'HTML → CSS → pixels' },
]
</script>

<template>
  <div class="flow">
    <div v-for="(s, i) in steps" :key="s.t" class="step" :class="{ on: step >= i + 1, now: step === i + 1 }">
      <span class="n">{{ i + 1 }}</span>
      <strong>{{ s.t }}</strong>
      <span class="d">{{ s.d }}</span>
      <code>{{ s.ex }}</code>
    </div>
  </div>
  <div class="lane">
    <div class="actor">
      <span class="i-carbon-laptop" /> YOU / BROWSER
      <small>asks for a page</small>
    </div>
    <div class="wire">
      <span class="pkt req" :class="{ go: step >= 3 }">request →</span>
      <span class="label">INTERNET · routes the request</span>
      <span class="pkt res" :class="{ go: step >= 4 }">← response</span>
    </div>
    <div class="actor">
      <span class="i-carbon-bare-metal-server" /> WEB SERVER
      <small>stores files, sends a response</small>
    </div>
  </div>
</template>

<style scoped>
.flow { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.6rem; }
.step {
  display: flex; flex-direction: column; gap: 0.2rem;
  background: var(--panel); border: 1px solid var(--line); border-radius: 14px;
  padding: 0.7rem; opacity: 0.35; transition: all 0.3s;
}
.step.on { opacity: 1; }
.step.now { border-color: var(--amber); box-shadow: 0 0 0 3px rgba(255, 191, 89, 0.15); }
.n { font: 800 0.75rem 'Fira Code', monospace; color: var(--amber); }
strong { color: var(--teal); font-size: 0.85rem; letter-spacing: 0.08em; }
.d { font-size: 0.8rem; color: var(--text); }
code { font-size: 0.62rem !important; background: transparent !important; color: var(--muted) !important; padding: 0 !important; }
.lane { margin-top: 1.6rem; display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 1rem; align-items: center; }
.actor {
  display: flex; flex-direction: column; align-items: center; gap: 0.3rem;
  font-weight: 800; font-size: 0.8rem; letter-spacing: 0.08em;
  border: 1.5px solid var(--teal); border-radius: 14px; padding: 0.8rem;
}
.actor span { font-size: 1.6rem; color: var(--teal); }
.actor small { font-weight: 400; color: var(--muted); letter-spacing: 0; }
.wire { position: relative; height: 4.5rem; border-top: 2px dashed var(--line); border-bottom: 2px dashed var(--line); }
.label { position: absolute; inset: 0; display: grid; place-items: center; font-size: 0.7rem; letter-spacing: 0.1em; color: var(--muted); }
.pkt { position: absolute; font: 700 0.75rem 'Fira Code', monospace; transition: left 0.9s ease, opacity 0.3s; opacity: 0; }
.req { top: -0.75rem; left: 0; color: var(--amber); background: var(--navy); padding: 0 6px; }
.req.go { opacity: 1; left: 70%; }
.res { bottom: -0.75rem; left: 75%; color: var(--teal); background: var(--navy); padding: 0 6px; }
.res.go { opacity: 1; left: 0; }
</style>
