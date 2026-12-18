<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'ghost'; to?: string; type?: 'button' | 'submit' }>(), { variant: 'primary', type: 'button' })
</script>
<template>
  <NuxtLink v-if="to" :to="to" :class="['btn', variant]"><slot /></NuxtLink>
  <button v-else :type="type" :class="['btn', variant]"><slot /></button>
</template>
<style scoped>
.btn { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; padding: 0 1.25rem; border-radius: var(--r); font: 600 1rem var(--f-body); text-decoration: none; cursor: pointer; border: 2px solid var(--c-ink); }
.primary { background: var(--c-ink); color: var(--c-salt); }
.primary:hover { background: var(--c-tide); border-color: var(--c-tide); }
.ghost { background: transparent; color: var(--c-ink); }
.ghost:hover { background: var(--c-foam); }
</style>
