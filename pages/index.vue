<script setup lang="ts">
const sites = useHeritage()
useHead({ title: 'Pangasinan Heritage Digital Showcase' })
</script>
<template>
  <div class="hero">
    <AppText as="h1" size="display">Hundred islands, one lighthouse, a hot spring.</AppText>
    <AppText muted>Plan a trip through Pangasinan’s best-known heritage sites. This page loads fast on 3G and works on any screen.</AppText>
    <AppButton to="#sites">See the sites</AppButton>
  </div>
  <div id="sites"><HeritageGrid :sites="sites" /></div>
</template>
<style scoped>.hero { padding: var(--s-5) 0 var(--s-4); } #sites { padding-bottom: var(--s-4); scroll-margin-top: var(--s-2); }</style>
