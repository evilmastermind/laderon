<script setup lang="ts">
const route = useRoute()
await navigateTo(
  { path: '/art-of-the-blade', query: route.query, hash: route.hash },
  { redirectCode: 301 },
)
</script>

<template><span /></template>
