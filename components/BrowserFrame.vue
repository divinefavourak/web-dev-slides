<!--
  A mock browser window (cream page, address bar, three dots).
  <BrowserFrame url="localhost:5500" tab="My page"> ...page content... </BrowserFrame>
  <BrowserFrame url="..." src="/demo/week-1/index.html" :height="300" />
-->
<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{ url?: string; tab?: string; src?: string; height?: number; scale?: number }>(),
  { url: 'localhost:5500', height: 260, scale: 1 },
)
// Make `/demo/...` work no matter where the deck is deployed.
const frameSrc = computed(() =>
  props.src?.startsWith('/') ? import.meta.env.BASE_URL + props.src.slice(1) : props.src,
)
</script>

<template>
  <div class="browser">
    <div class="bar">
      <i /><i /><i />
      <span v-if="tab" class="tab">{{ tab }}</span>
      <span class="url">{{ url }}</span>
    </div>
    <div class="page" :style="{ height: height + 'px' }">
      <iframe
        v-if="frameSrc"
        :src="frameSrc"
        :style="{ width: 100 / scale + '%', height: height / scale + 'px', transform: `scale(${scale})` }"
        loading="lazy"
        title="Preview"
      />
      <div v-else class="content"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.browser {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #c9d4d8;
  background: var(--cream);
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.6);
}
.bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  background: #dfe7ea;
}
i { width: 9px; height: 9px; border-radius: 50%; background: #ff6b6b; }
i:nth-child(2) { background: #ffbf59; }
i:nth-child(3) { background: #2fd2b7; }
.tab {
  font-size: 0.65rem;
  background: var(--cream);
  color: var(--ink);
  padding: 2px 10px;
  border-radius: 6px 6px 0 0;
  margin-left: 6px;
}
.url {
  flex: 1;
  font-size: 0.7rem;
  background: #f7fafb;
  color: #50636d;
  border-radius: 6px;
  padding: 3px 9px;
  margin-left: 4px;
}
.page { overflow: hidden; position: relative; }
iframe { border: 0; transform-origin: 0 0; display: block; background: white; }
.content { padding: 1rem 1.2rem; color: var(--ink); height: 100%; overflow: auto; }
.content :deep(h1), .content :deep(h2), .content :deep(p), .content :deep(li) { color: var(--ink); border: 0; padding: 0; }
.content :deep(h1) { font-size: 1.5rem; margin: 0 0 0.4rem; }
</style>
