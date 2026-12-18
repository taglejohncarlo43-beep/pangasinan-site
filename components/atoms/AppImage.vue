<!-- components/atoms/AppImage.vue -->
<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
  ratio?: string
}>()

const failed = ref(false)
watch(() => props.src, () => (failed.value = false))
</script>

<template>
  <div class="app-image" :style="{ aspectRatio: ratio ?? '4 / 3' }">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      loading="lazy"
      @error="failed = true"
    />
    <div v-else class="app-image__fallback" role="img" :aria-label="alt">
      <span>{{ alt }}</span>
    </div>
  </div>
</template>

<style scoped>
.app-image {
  width: 100%;
  overflow: hidden;
  background: #e4ece8;
}
.app-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.app-image__fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 1rem;
  text-align: center;
  color: #4a5d55;
  font-size: 0.9rem;
}
</style>