<script setup lang="ts">
const open = useCampaignSearch()
const query = ref('')
const { data: pages } = await useCampaign()
const results = computed(() => {
  const term = query.value.trim().toLowerCase()

  if (!term) {
    return (
      pages.value
        ?.filter((page) => page.category === 'discipline')
        .slice(0, 6) ?? []
    )
  }

  return (
    pages.value
      ?.filter((page) =>
        `${page.title} ${page.discipline ?? ''} ${page.kind ?? ''}`
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 30) ?? []
  )
})
const router = useRouter()
function navigate(path?: string) {
  if (path) {
    open.value = false
    router.push(path)
  }
}
function onShortcut(event: KeyboardEvent) {
  const target = event.target as HTMLElement

  if (
    event.key === '/' &&
    !['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) &&
    !target.isContentEditable
  ) {
    event.preventDefault()
    open.value = true
  }
}
onMounted(() => window.addEventListener('keydown', onShortcut))
onUnmounted(() => window.removeEventListener('keydown', onShortcut))
</script>

<template>
  <UModal
    v-model:open="open"
    title="Search the codex"
    description="Find a discipline, maneuver, stance, or campaign rule."
    :ui="{ content: 'rounded-none bg-[#20201b] ring-[#494536]' }"
  >
    <template #body>
      <UInput
        v-model="query"
        autofocus
        icon="i-lucide-search"
        placeholder="A name, discipline, or technique..."
        aria-label="Search campaign content"
        class="w-full"
        size="xl"
        @keydown.enter="navigate(results[0]?.path)"
      />
      <p class="search-caption">
        {{
          query
            ? `${results.length} results${results.length === 30 ? ' (first 30)' : ''}`
            : 'Explore the disciplines'
        }}
      </p>
      <div class="search-results">
        <NuxtLink
          v-for="page in results"
          :key="page.path"
          :to="page.path"
          @click="open = false"
        >
          <span>
            {{ page.title }}
            <small>
              {{
                page.category === 'technique'
                  ? `${page.discipline} · Tier ${page.tier} ${page.kind}`
                  : page.category
              }}
            </small>
          </span>
          <UIcon name="i-lucide-arrow-up-right" />
        </NuxtLink>
        <p v-if="!results.length" class="empty-state">
          No entries found. Try a different name or discipline.
        </p>
      </div>
    </template>
  </UModal>
</template>
