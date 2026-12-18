<!-- components/molecules/HeritageCard.vue -->
<script setup lang="ts">
const props = defineProps<{
  name: string
  town: string
  category: string
  blurb: string
  color?: string | number
  image?: string
}>()

// Photos in public/images, matched by site name.
const photos: Record<string, string> = {
  'hundred islands': '/images/hundred-islands.jpg',
  'cape bolinao lighthouse': '/images/cape-bolinao-lighthouse.jpg',
  'balungao hot spring': '/images/balungao-hot-spring.jpg',
}

const src = computed(
  () => props.image || photos[props.name.trim().toLowerCase()] || ''
)
const failed = ref(false)
watch(src, () => (failed.value = false))

const accent = computed(() => {
  if (props.color === undefined || props.color === '') return '#d9e3de'
  return typeof props.color === 'number'
    ? `hsl(${props.color} 40% 85%)`
    : String(props.color)
})
</script>

<template>
  <article class="card">
    <div class="card__media" :style="{ background: accent }">
      <img
        v-if="src && !failed"
        :src="src"
        :alt="`${name}, ${town}`"
        loading="lazy"
        @error="failed = true"
      />
    </div>
    <div class="card__body">
      <p class="card__meta">{{ town }}, Pangasinan — {{ category }}</p>
      <h3 class="card__title">{{ name }}</h3>
      <p class="card__text">{{ blurb }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: #fff;
  border: 1px solid #d9e3de;
  border-radius: 4px;
  overflow: hidden;
  height: 100%;
}
.card__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.card__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card__body {
  padding: 1rem 1rem 1.25rem;
}
.card__meta {
  margin: 0 0 0.5rem;
  font-size: 0.8rem;
  color: #4a5d55;
}
.card__title {
  margin: 0 0 0.5rem;
  font-size: 1.4rem;
}
.card__text {
  margin: 0;
  line-height: 1.6;
}
</style>