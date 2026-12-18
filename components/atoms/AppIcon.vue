<script setup lang="ts">
// Inline SVG icons: no icon font, no extra request. Decorative unless `label` is given.
const props = withDefaults(defineProps<{ name: 'pin' | 'search' | 'menu' | 'close' | 'arrow'; size?: number; label?: string }>(), { size: 20 })
const paths: Record<string, string> = {
  pin: 'M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zm0-9a3 3 0 110-6 3 3 0 010 6z',
  search: 'M10 3a7 7 0 105 12l5 5 1.5-1.5-5-5A7 7 0 0010 3z',
  menu: 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z',
  close: 'M5 3.6L12 10.6l7-7L20.4 5l-7 7 7 7-1.4 1.4-7-7-7 7L3.6 19l7-7-7-7z',
  arrow: 'M4 11h12.2l-5-5L12.6 4.6 20 12l-7.4 7.4-1.4-1.4 5-5H4z'
}
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" :role="label ? 'img' : undefined" :aria-label="label" :aria-hidden="label ? undefined : 'true'"><path :d="paths[name]" /></svg>
</template>
