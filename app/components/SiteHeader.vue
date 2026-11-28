<script setup lang="ts">
const searchOpen = useCampaignSearch()
const menuOpen = ref(false)
const route = useRoute()
watch(
  () => route.path,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <NuxtLink to="/" class="brand" aria-label="Tariaj, la campagna">
        <BladeMark />
        <span>
          TARIAJ
          <small>CAMPAGNA #8975</small>
        </span>
      </NuxtLink>
      <nav class="desktop-nav" aria-label="Main navigation">
        <NuxtLink to="/" :class="{ active: route.path === '/' }">
          La campagna
        </NuxtLink>
        <NuxtLink
          to="/art-of-the-blade"
          :class="{ active: route.path.startsWith('/art-of-the-blade') }"
        >
          Art of the Blade
        </NuxtLink>
      </nav>
      <div class="header-actions">
        <UButton
          icon="i-lucide-search"
          color="neutral"
          variant="ghost"
          aria-label="Search the campaign"
          @click="searchOpen = true"
        >
          <span class="search-label">Search</span>
          <kbd class="search-shortcut">/</kbd>
        </UButton>
        <UButton
          class="mobile-menu-toggle"
          :icon="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
          color="neutral"
          variant="ghost"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
          @click="menuOpen = !menuOpen"
        />
      </div>
    </div>
    <nav
      v-if="menuOpen"
      id="mobile-navigation"
      class="mobile-nav"
      aria-label="Mobile navigation"
    >
      <NuxtLink to="/">La campagna</NuxtLink>
      <NuxtLink to="/art-of-the-blade">Art of the Blade</NuxtLink>
    </nav>
  </header>
</template>
