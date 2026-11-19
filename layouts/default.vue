<!--
  Overrides the theme's `default` layout so every slide can show the small
  teal label from the PDF deck. Usage in frontmatter:   kicker: FLEXBOX / ONE DIMENSION
  A kicker that starts with "LIVE" is drawn as an amber pill (hands-on task).
-->
<script setup lang="ts">
const props = defineProps<{ kicker?: string }>()
const isLive = () => (props.kicker ?? '').toUpperCase().startsWith('LIVE')
</script>

<template>
  <div class="slidev-layout default">
    <p v-if="kicker" class="kicker" :class="{ live: isLive() }">{{ kicker }}</p>
    <slot />
  </div>
</template>
