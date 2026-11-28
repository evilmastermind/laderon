<script setup lang="ts">
defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
</script>
<template>
  <UApp>
    <div class="error-page">
      <BladeMark />
      <p class="eyebrow">{{ error.statusCode ?? 500 }} · THE PATH ENDS HERE</p>
      <h1>
        {{
          error.statusCode === 404
            ? 'Lost in the sands.'
            : 'A page out of place.'
        }}
      </h1>
      <p>
        {{
          error.statusCode === 404
            ? 'This page has not been written, or the path has changed.'
            : 'The codex could not be opened. Please try again.'
        }}
      </p>
      <UButton
        class="gold-button"
        to="/art-of-the-blade"
        size="xl"
        icon="i-lucide-arrow-left"
      >
        Return to the codex
      </UButton>
    </div>
  </UApp>
</template>
