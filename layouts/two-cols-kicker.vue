<!--
  Kicker + full-width title, then two columns.

    ---
    layout: two-cols-kicker
    kicker: FLEXBOX / ONE DIMENSION
    split: 1fr 1.2fr        # optional, any grid-template-columns value
    ---
    # Title spans the top          <- default slot (before any ::slot::)
    ::left::
    left column
    ::right::
    right column
-->
<script setup lang="ts">
const props = withDefaults(defineProps<{ kicker?: string; split?: string }>(), { split: '1fr 1fr' })
const isLive = () => (props.kicker ?? '').toUpperCase().startsWith('LIVE')
</script>

<template>
  <div class="slidev-layout default">
    <p v-if="kicker" class="kicker" :class="{ live: isLive() }">{{ kicker }}</p>
    <slot />
    <div class="cols" :style="{ gridTemplateColumns: split }">
      <div class="col"><slot name="left" /></div>
      <div class="col"><slot name="right" /></div>
    </div>
  </div>
</template>

<style scoped>
.cols { display: grid; gap: 1.6rem; align-items: start; }
.col { min-width: 0; }
</style>
