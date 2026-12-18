<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
</script>
<template>
  <header class="hdr">
    <div class="wrap bar">
      <NuxtLink to="/" class="brand">Pangasinan Heritage</NuxtLink>
      <button class="toggle" :aria-expanded="open" aria-controls="main-nav" @click="open = !open">
        <AppIcon :name="open ? 'close' : 'menu'" /><span class="sr-only">{{ open ? 'Close' : 'Open' }} menu</span>
      </button>
      <nav id="main-nav" aria-label="Main" :class="{ open }">
        <NavItem to="/">Sites</NavItem>
        <NavItem to="/library">Component library</NavItem>
      </nav>
    </div>
  </header>
</template>
<style scoped>
.hdr { background: var(--c-foam); border-bottom: 1px solid var(--c-line); }
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; }
.brand { font: 700 1.2rem var(--f-display); color: var(--c-ink); text-decoration: none; padding: var(--s-1) 0; }
.toggle { background: none; border: 0; min-width: 44px; min-height: 44px; color: var(--c-ink); cursor: pointer; }
nav { display: none; width: 100%; flex-direction: column; }
nav.open { display: flex; }
@media (min-width: 640px) { .toggle { display: none; } nav { display: flex; width: auto; flex-direction: row; } }
</style>
