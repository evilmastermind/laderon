<script setup lang="ts">
const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, ''))
const { data: page } = await useAsyncData(
  () => `blade:${path.value}`,
  () => queryCollection('blade').path(path.value).first(),
  { watch: [path] },
)

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'This page has not been written.',
  })
}

const { data: pages } = await useCampaign()
const tab = ref('rules')
const tier = ref('All tiers')
const kind = ref('All types')
const query = ref('')
const isDiscipline = computed(() => page.value?.category === 'discipline')
const discipline = computed(() =>
  pages.value?.find(
    (entry) =>
      entry.category === 'discipline' && entry.slug === page.value?.slug,
  ),
)
const techniques = computed(
  () =>
    pages.value?.filter(
      (entry) =>
        entry.category === 'technique' && entry.slug === page.value?.slug,
    ) ?? [],
)
const filtered = computed(() =>
  techniques.value
    .filter(
      (entry) =>
        (tier.value === 'All tiers' ||
          entry.tier === Number(tier.value.replace('Tier ', ''))) &&
        (kind.value === 'All types' || entry.kind === kind.value) &&
        entry.title.toLowerCase().includes(query.value.toLowerCase()),
    )
    .sort(
      (a, b) => (a.tier ?? 0) - (b.tier ?? 0) || a.title.localeCompare(b.title),
    ),
)
const toc = computed(() => page.value?.body?.toc?.links ?? [])
const siblings = computed(
  () => pages.value?.filter((entry) => entry.category === 'discipline') ?? [],
)
const currentIndex = computed(() =>
  siblings.value.findIndex((entry) => entry.slug === page.value?.slug),
)
const next = computed(
  () => siblings.value[(currentIndex.value + 1) % siblings.value.length],
)
watch(path, () => {
  tab.value = 'rules'
  tier.value = 'All tiers'
  kind.value = 'All types'
  query.value = ''
})
watch(
  () => route.hash,
  async (hash) => {
    if (hash && isDiscipline.value) {
      tab.value = 'rules'
      await nextTick()
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView()
    }
  },
)
function clearFilters() {
  query.value = ''
  tier.value = 'All tiers'
  kind.value = 'All types'
}
function switchTab() {
  tab.value = tab.value === 'techniques' ? 'rules' : 'techniques'
  nextTick(() =>
    document
      .getElementById(tab.value === 'rules' ? 'rules-tab' : 'techniques-tab')
      ?.focus(),
  )
}
useSeoMeta({
  title: () => `${page.value?.title ?? 'Codex'} | Art of the Blade | Tariaj`,
  description: () =>
    page.value?.description ||
    `Read ${page.value?.title} in Tariaj's Art of the Blade campaign codex.`,
})
</script>

<template>
  <div v-if="page" class="document-page">
    <div class="wrap document-breadcrumb">
      <NuxtLink to="/art-of-the-blade">Art of the Blade</NuxtLink>
      <span>/</span>
      <template v-if="discipline && !isDiscipline">
        <NuxtLink :to="discipline.path">{{ discipline.title }}</NuxtLink>
        <span>/</span>
      </template>
      <span>{{ page.title }}</span>
    </div>
    <section v-if="isDiscipline" class="discipline-banner wrap">
      <div class="discipline-banner-copy">
        <p class="eyebrow">A MARTIAL DISCIPLINE · {{ page.ability }}</p>
        <h1>{{ page.title }}</h1>
        <p>{{ page.description }}</p>
        <div class="discipline-tags">
          <span>
            <UIcon name="i-lucide-swords" />
            {{ techniques.length }} techniques
          </span>
          <span>
            <UIcon name="i-lucide-layers" />
            9 tiers of mastery
          </span>
        </div>
      </div>
      <div class="discipline-banner-art">
        <img
          :src="`/images/disciplines/${page.slug}.webp`"
          :alt="`${page.title} human warrior in a ruined desert world`"
          width="800"
          height="1200"
          fetchpriority="high"
        />
      </div>
    </section>
    <div
      class="wrap document-layout"
      :class="{ 'discipline-layout': isDiscipline }"
    >
      <aside class="codex-sidebar">
        <p class="eyebrow">ART OF THE BLADE</p>
        <NuxtLink to="/art-of-the-blade" class="sidebar-main">
          <UIcon name="i-lucide-grid-2x2" />
          All disciplines
        </NuxtLink>
        <NuxtLink to="/art-of-the-blade/initiation" class="sidebar-main">
          <UIcon name="i-lucide-book-open" />
          Initiation rules
        </NuxtLink>
        <p class="sidebar-label">THE DISCIPLINES</p>
        <nav aria-label="Disciplines">
          <NuxtLink
            v-for="entry in siblings"
            :key="entry.path"
            :to="entry.path"
            :class="{ selected: entry.slug === page.slug }"
          >
            {{ entry.title }}
          </NuxtLink>
        </nav>
        <NuxtLink to="/art-of-the-blade/credits" class="sidebar-credits">
          Sources & credits
          <UIcon name="i-lucide-arrow-up-right" />
        </NuxtLink>
      </aside>
      <div class="document-main">
        <template v-if="isDiscipline">
          <div
            class="document-tabs"
            role="tablist"
            aria-label="Discipline sections"
            @keydown.right.prevent="switchTab"
            @keydown.left.prevent="switchTab"
          >
            <button
              id="rules-tab"
              role="tab"
              :tabindex="tab === 'rules' ? 0 : -1"
              :aria-selected="tab === 'rules'"
              aria-controls="rules-panel"
              :class="{ selected: tab === 'rules' }"
              @click="tab = 'rules'"
            >
              Overview & rules
            </button>
            <button
              id="techniques-tab"
              role="tab"
              :tabindex="tab === 'techniques' ? 0 : -1"
              :aria-selected="tab === 'techniques'"
              aria-controls="techniques-panel"
              :class="{ selected: tab === 'techniques' }"
              @click="tab = 'techniques'"
            >
              Techniques
              <span>{{ techniques.length }}</span>
            </button>
          </div>
          <section
            v-if="tab === 'techniques'"
            id="techniques-panel"
            role="tabpanel"
            aria-labelledby="techniques-tab"
          >
            <div class="technique-toolbar">
              <UInput
                v-model="query"
                icon="i-lucide-search"
                placeholder="Find a technique..."
                aria-label="Find a technique"
                class="technique-input"
              />
              <USelect
                v-model="tier"
                :items="[
                  'All tiers',
                  ...Array.from(
                    { length: 9 },
                    (_, index) => `Tier ${index + 1}`,
                  ),
                ]"
                aria-label="Filter by tier"
              />
              <USelect
                v-model="kind"
                :items="['All types', 'Strike', 'Boost', 'Counter', 'Stance']"
                aria-label="Filter by technique type"
              />
            </div>
            <p class="technique-count" aria-live="polite">
              {{ filtered.length }} techniques
              <small>The number beside each technique is its tier.</small>
            </p>
            <div class="technique-list">
              <NuxtLink
                v-for="entry in filtered"
                :key="entry.path"
                :to="entry.path"
                class="technique-entry"
              >
                <span class="tier-mark">{{ entry.tier }}</span>
                <span>
                  <strong>{{ entry.title }}</strong>
                  <small>{{ entry.kind }}</small>
                </span>
                <UIcon name="i-lucide-arrow-up-right" />
              </NuxtLink>
            </div>
            <div v-if="!filtered.length" class="empty-state">
              <p>No techniques match these filters.</p>
              <UButton variant="outline" color="neutral" @click="clearFilters">
                Clear filters
              </UButton>
            </div>
          </section>
          <article
            v-else
            id="rules-panel"
            role="tabpanel"
            aria-labelledby="rules-tab"
            class="campaign-prose"
          >
            <ContentRenderer :value="page" />
          </article>
          <NuxtLink v-if="next" :to="next.path" class="next-discipline">
            <span>
              <small>NEXT DISCIPLINE</small>
              {{ next.title }}
            </span>
            <UIcon name="i-lucide-arrow-right" />
          </NuxtLink>
        </template>
        <template v-else>
          <div class="document-title">
            <p class="eyebrow">
              {{
                page.category === 'technique'
                  ? `${page.discipline} · Tier ${page.tier} ${page.kind}`
                  : 'THE CAMPAIGN CODEX'
              }}
            </p>
            <h1>{{ page.title }}</h1>
          </div>
          <article class="campaign-prose">
            <ContentRenderer :value="page" />
          </article>
          <NuxtLink
            :to="discipline?.path ?? '/art-of-the-blade'"
            class="back-link"
          >
            <UIcon name="i-lucide-arrow-left" />
            {{
              discipline
                ? `Back to ${discipline.title}`
                : 'Back to the disciplines'
            }}
          </NuxtLink>
        </template>
      </div>
      <aside v-if="!isDiscipline && toc.length" class="page-toc">
        <p class="eyebrow">ON THIS PAGE</p>
        <nav aria-label="Table of contents">
          <a v-for="heading in toc" :key="heading.id" :href="`#${heading.id}`">
            {{ heading.text }}
          </a>
        </nav>
      </aside>
    </div>
  </div>
</template>
