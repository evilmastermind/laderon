<script setup lang="ts">
defineProps<{ href?: string }>()
</script>

<template>
  <UButton
    v-if="href === '/art-of-the-blade/initiation'"
    :to="href"
    class="gold-button initiation-button"
    size="xl"
    icon="i-lucide-book-open"
    trailing-icon="i-lucide-arrow-right"
  >
    <slot />
  </UButton>
  <NuxtLink v-else :to="href"><slot /></NuxtLink>
</template>
