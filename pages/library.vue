<script setup lang="ts">
useHead({ title: 'Component library · Pangasinan Heritage' })
const sample = useHeritage()[0]
const tokens = [
  { name: 'Ink', value: '#0b2e33' }, { name: 'Tide', value: '#14606f' }, { name: 'Coral', value: '#b83a26' },
  { name: 'Sun', value: '#f2b134', textOn: '#0b2e33' }, { name: 'Foam', value: '#e3eeec', textOn: '#0b2e33' }
]
// Per-component docs: description, props, accessibility, usage.
const docs = [
  { level: 'Atom', name: 'AppButton', desc: 'Action or link styled as a button. Renders <button> or NuxtLink.', props: 'variant: primary | ghost; to?: string; type?: button | submit', a11y: '44px min target, visible focus ring, real <button>/<a> semantics.', usage: '<AppButton to="/library">Open</AppButton>' },
  { level: 'Atom', name: 'AppText', desc: 'Typography scale. `as` sets the tag, `size` sets the look.', props: 'as?: string; size?: display | h2 | h3 | body | small; muted?: boolean', a11y: 'Keeps heading order independent of visual size. Muted color is 7:1 on salt.', usage: '<AppText as="h2" size="h2">Title</AppText>' },
  { level: 'Atom', name: 'ColorToken', desc: 'Swatch for one design token.', props: 'name: string; value: string; textOn?: string', a11y: 'Name and hex are text, not color alone.', usage: '<ColorToken name="Ink" value="#0b2e33" />' },
  { level: 'Atom', name: 'AppIcon', desc: 'Inline SVG icon (pin, search, menu, close, arrow).', props: 'name; size?: number; label?: string', a11y: 'Hidden from screen readers unless `label` is set.', usage: '<AppIcon name="pin" label="Location" />' },
  { level: 'Atom', name: 'AppImage', desc: 'Image with fixed dimensions and lazy loading.', props: 'src?; alt (required); width?; height?; color?; priority?', a11y: 'alt is required; dimensions prevent layout shift.', usage: '<AppImage alt="Hundred Islands" src="/hi.webp" />' },
  { level: 'Molecule', name: 'HeritageCard', desc: 'Image, location and short summary for one site.', props: 'name; town; category; blurb; color?; headingLevel?', a11y: 'Article landmark with a heading; heading level is configurable.', usage: '<HeritageCard name="…" town="…" category="…" blurb="…" />' },
  { level: 'Molecule', name: 'SearchForm', desc: 'Search field with v-model.', props: 'v-model: string; label?: string', a11y: 'role="search", associated label, 44px target.', usage: '<SearchForm v-model="q" />' },
  { level: 'Molecule', name: 'NavItem', desc: 'One navigation link with active state.', props: 'to: string', a11y: 'Active page gets aria-current="page" from NuxtLink.', usage: '<NavItem to="/">Sites</NavItem>' },
  { level: 'Organism', name: 'HeritageGrid', desc: 'Searchable, responsive grid of HeritageCards.', props: 'sites: Site[]', a11y: 'Live region announces result count; empty state explains what to do.', usage: '<HeritageGrid :sites="sites" />' },
  { level: 'Organism', name: 'HeaderNavigation', desc: 'Site header with collapsible mobile menu.', props: 'none', a11y: 'aria-expanded toggle, labelled nav, skip link in app.vue.', usage: '<HeaderNavigation />' }
]
</script>
<template>
  <div class="lib">
    <AppText as="h1" size="display">Component library</AppText>
    <AppText muted>Atomic design: atoms combine into molecules, molecules into organisms. Each entry lists what it does, its props, accessibility notes and usage.</AppText>

    <AppText as="h2" size="h2">Color tokens</AppText>
    <ul class="swatches"><ColorToken v-for="t in tokens" :key="t.name" v-bind="t" /></ul>

    <AppText as="h2" size="h2">Live examples</AppText>
    <div class="demo"><AppButton>Primary</AppButton><AppButton variant="ghost">Ghost</AppButton><AppIcon name="pin" label="Location" :size="28" /></div>
    <div class="demo-card"><HeritageCard v-bind="sample" :color="sample.hue" /></div>

    <AppText as="h2" size="h2">Documentation</AppText>
    <section v-for="d in docs" :key="d.name" class="doc" :aria-labelledby="d.name">
      <AppText :id="d.name" as="h3" size="h3">{{ d.name }} <small>({{ d.level }})</small></AppText>
      <p>{{ d.desc }}</p>
      <dl>
        <dt>Props</dt><dd>{{ d.props }}</dd>
        <dt>Accessibility</dt><dd>{{ d.a11y }}</dd>
        <dt>Usage</dt><dd><code>{{ d.usage }}</code></dd>
      </dl>
    </section>
  </div>
</template>
<style scoped>
.lib { padding: var(--s-4) 0; }
.swatches { display: flex; flex-wrap: wrap; gap: var(--s-2); padding: 0; margin: 0 0 var(--s-3); }
.demo { display: flex; gap: var(--s-2); align-items: center; flex-wrap: wrap; margin-bottom: var(--s-3); }
.demo-card { max-width: 20rem; margin-bottom: var(--s-3); }
.doc { border-top: 1px solid var(--c-line); padding: var(--s-2) 0; }
dt { font-weight: 700; } dd { margin: 0 0 var(--s-1); } code { background: var(--c-foam); padding: 2px 6px; border-radius: 4px; overflow-wrap: anywhere; }
small { font: 400 .9rem var(--f-body); color: #3c5559; }
</style>
