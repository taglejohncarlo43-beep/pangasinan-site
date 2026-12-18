<script setup lang="ts">defineProps<{ name: string; value: string; textOn?: string }>()</script>
<template>
  <li class="sw" :style="{ background: value, color: textOn || '#fff' }"><strong>{{ name }}</strong><span>{{ value }}</span></li>
</template>
<style scoped>
.sw { list-style: none; display: grid; padding: var(--s-2); min-width: 8rem; min-height: 5rem; border-radius: var(--r); align-content: end; border: 1px solid var(--c-line); }
</style>
