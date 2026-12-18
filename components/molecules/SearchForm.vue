<script setup lang="ts">
const model = defineModel<string>({ default: '' })
defineProps<{ label?: string }>()
</script>
<template>
  <form role="search" class="search" @submit.prevent>
    <label for="site-search" class="sr-only">{{ label || 'Search heritage sites' }}</label>
    <AppIcon name="search" class="ico" />
    <input id="site-search" v-model="model" type="search" placeholder="Search by site or town" autocomplete="off" />
  </form>
</template>
<style scoped>
.search { position: relative; max-width: 28rem; }
.ico { position: absolute; left: 12px; top: 12px; color: var(--c-tide); }
input { width: 100%; min-height: 44px; padding: 0 var(--s-2) 0 2.5rem; border: 2px solid var(--c-ink); border-radius: var(--r); font: 1rem var(--f-body); background: #fff; color: var(--c-ink); }
</style>
