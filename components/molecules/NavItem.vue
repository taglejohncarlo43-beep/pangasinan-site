<script setup lang="ts">defineProps<{ to: string }>()</script>
<template><NuxtLink :to="to" class="nav-item" active-class="on" exact-active-class="on"><slot /></NuxtLink></template>
<style scoped>
.nav-item { display: flex; align-items: center; min-height: 44px; padding: 0 var(--s-2); color: var(--c-ink); text-decoration: none; font-weight: 600; border-bottom: 3px solid transparent; }
.nav-item:hover { border-color: var(--c-line); }
.on { border-color: var(--c-coral); }
</style>
