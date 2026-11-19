<!--
  Loads the real campaign page at a chosen viewport width (390 / 768 / 1200),
  scaled to fit the slide, so the media query actually fires.
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ src?: string; frameWidth?: number; frameHeight?: number }>(), {
  src: '/demo/makers-in-motion/index.html',
  frameWidth: 760,
  frameHeight: 330,
})
const widths = [390, 768, 1200]
const vw = ref(390)
const url = computed(() => import.meta.env.BASE_URL + props.src.replace(/^\//, ''))
const scale = computed(() => Math.min(1, props.frameWidth / vw.value))
</script>

<template>
  <div class="vd">
    <div class="ctl">
      <button v-for="w in widths" :key="w" :class="{ on: vw === w }" @click="vw = w">
        <span :class="w < 500 ? 'i-carbon-mobile' : w < 1000 ? 'i-carbon-tablet' : 'i-carbon-laptop'" />
        {{ w }}px
      </button>
      <span class="note">{{ vw < 768 ? 'below 48rem → one column' : 'at/above 48rem → columns appear' }}</span>
    </div>
    <div class="viewport" :style="{ width: vw * scale + 'px', height: frameHeight + 'px' }">
      <iframe
        :src="url"
        title="Campaign page preview"
        :style="{ width: vw + 'px', height: frameHeight / scale + 'px', transform: `scale(${scale})` }"
      />
    </div>
  </div>
</template>

<style scoped>
.ctl { display: flex; gap: 0.4rem; align-items: center; margin-bottom: 0.6rem; }
button { display: inline-flex; align-items: center; gap: 0.3rem; font: 0.75rem 'Fira Code', monospace; padding: 0.25rem 0.6rem; border-radius: 8px; border: 1px solid var(--line); color: var(--muted); }
button.on { border-color: var(--teal); color: var(--teal); }
.note { margin-left: 0.6rem; font-size: 0.75rem; color: var(--amber); }
.viewport { margin: 0 auto; border: 6px solid #1c3644; border-radius: 16px; overflow: hidden; transition: width 0.35s ease; background: white; }
iframe { border: 0; transform-origin: 0 0; display: block; }
</style>
