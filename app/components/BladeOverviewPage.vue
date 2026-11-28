<script setup lang="ts">
import DisciplineLibrary from './DisciplineLibrary.vue'
import BladeOverviewLink from './BladeOverviewLink.vue'

const { data: overview } = await useAsyncData('blade-overview', () =>
  queryCollection('blade').path('/art-of-the-blade').first(),
)
// Keep the overview's Markdown; render its discipline table as the card library.
const components = { table: DisciplineLibrary, a: BladeOverviewLink }
useSeoMeta({
  title: 'Art of the Blade | Tariaj',
  description: () => overview.value?.description,
})
</script>

<template>
  <div class="wrap blade-overview">
    <NuxtLink to="/" class="breadcrumb">Tariaj / Campaign rules</NuxtLink>
    <article v-if="overview" class="overview-copy">
      <ContentRenderer :value="overview" :components="components" />
    </article>
  </div>
</template>
