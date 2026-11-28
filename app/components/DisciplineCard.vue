<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  slug: string
  path: string
  ability?: string
  number?: number
}>()
</script>

<template>
  <NuxtLink :to="path" class="discipline-card">
    <div class="card-art">
      <img
        :src="`/images/disciplines/${slug}.webp`"
        :alt="`${title} warrior in the desert wasteland`"
        loading="lazy"
        width="640"
        height="960"
      />
      <span class="card-number">
        {{ String(number ?? 1).padStart(2, '0') }}
      </span>
      <span class="card-ability">{{ ability }}</span>
    </div>
    <div class="card-copy">
      <h3>
        {{ title }}
        <UIcon name="i-lucide-arrow-up-right" />
      </h3>
      <p>{{ description }}</p>
      <span class="card-link">
        Rules & techniques
        <span aria-hidden="true">→</span>
      </span>
    </div>
  </NuxtLink>
</template>
