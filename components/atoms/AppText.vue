<script setup lang="ts">
// Typography atom: one component for the whole type scale.
withDefaults(defineProps<{ as?: string; size?: 'display' | 'h2' | 'h3' | 'body' | 'small'; muted?: boolean }>(), { as: 'p', size: 'body' })
</script>
<template><component :is="as" :class="['t', size, { muted }]"><slot /></component></template>
<style scoped>
.t { margin: 0 0 var(--s-2); max-width: 65ch; }
.display { font: 700 clamp(2.2rem, 7vw, 4.2rem)/1.05 var(--f-display); letter-spacing: -.02em; }
.h2 { font: 700 clamp(1.5rem, 4vw, 2.2rem)/1.15 var(--f-display); }
.h3 { font: 700 1.25rem/1.25 var(--f-display); }
.small { font-size: .875rem; }
.muted { color: #3c5559; }
</style>
