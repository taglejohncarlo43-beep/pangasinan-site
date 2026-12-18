<script setup lang="ts">
import type { Site } from '~/composables/useHeritage'
const props = defineProps<{ sites: Site[] }>()
const q = ref('')
const shown = computed(() => props.sites.filter(s => (s.name + s.town + s.category).toLowerCase().includes(q.value.trim().toLowerCase())))
</script>
<template>
  <section aria-labelledby="grid-h">
    <AppText id="grid-h" as="h2" size="h2">Three places to start</AppText>
    <SearchForm v-model="q" />
    <p class="sr-only" role="status" aria-live="polite">{{ shown.length }} sites shown</p>
    <ul v-if="shown.length" class="grid">
      <li v-for="s in shown" :key="s.id"><HeritageCard :name="s.name" :town="s.town" :category="s.category" :blurb="s.blurb" :color="s.hue" /></li>
    </ul>
    <AppText v-else muted class="empty">No site matches “{{ q }}”. Try a town name like Bolinao.</AppText>
  </section>
</template>
<style scoped>
.grid { list-style: none; padding: 0; margin: var(--s-3) 0 0; display: grid; gap: var(--s-3); grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); }
.empty { margin-top: var(--s-3); }
</style>
