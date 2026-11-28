<script setup lang="ts">
const { data: pages } = await useCampaign()
const route = useRoute()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const ability = ref('All abilities')
const abilities = [
  'All abilities',
  'Strength',
  'Dexterity',
  'Constitution',
  'Intelligence',
  'Wisdom',
  'Charisma',
]
const allDisciplines = computed(
  () => pages.value?.filter((page) => page.category === 'discipline') ?? [],
)
const disciplines = computed(() =>
  allDisciplines.value.filter(
    (page) =>
      (ability.value === 'All abilities' || page.ability === ability.value) &&
      `${page.title} ${page.description}`
        .toLowerCase()
        .includes(query.value.toLowerCase().trim()),
  ),
)
const techniques = computed(() =>
  query.value.trim()
    ? (pages.value?.filter(
        (page) =>
          page.category === 'technique' &&
          (ability.value === 'All abilities' ||
            page.ability === ability.value) &&
          `${page.title} ${page.discipline} ${page.kind}`
            .toLowerCase()
            .includes(query.value.toLowerCase().trim()),
      ) ?? [])
    : [],
)
function clearFilters() {
  query.value = ''
  ability.value = 'All abilities'
}
</script>

<template>
  <section
    class="discipline-library library-body"
    aria-label="Discipline library"
  >
    <div class="library-toolbar">
      <div>
        <p class="result-count" aria-live="polite">
          {{ disciplines.length }} of {{ allDisciplines.length }} disciplines
        </p>
      </div>
      <div class="library-controls">
        <UInput
          v-model="query"
          icon="i-lucide-search"
          placeholder="Search disciplines & techniques..."
          aria-label="Search disciplines and techniques"
          size="lg"
          class="library-search"
        />
        <USelect
          v-model="ability"
          :items="abilities"
          aria-label="Filter by associated ability"
          size="lg"
          class="ability-select"
        />
      </div>
    </div>
    <div v-if="disciplines.length" class="discipline-grid">
      <DisciplineCard
        v-for="page in disciplines"
        :key="page.path"
        v-bind="page"
        :number="allDisciplines.indexOf(page) + 1"
      />
    </div>
    <div v-if="!disciplines.length && !techniques.length" class="empty-state">
      <UIcon name="i-lucide-search" />
      <h2>No paths found.</h2>
      <p>Try another name or associated ability.</p>
      <UButton color="neutral" variant="outline" @click="clearFilters">
        Clear filters
      </UButton>
    </div>
    <div v-if="techniques.length" class="technique-search">
      <div class="section-heading">
        <h2>Matching techniques</h2>
        <span>{{ techniques.length }} entries</span>
      </div>
      <div class="technique-grid">
        <NuxtLink
          v-for="page in techniques"
          :key="page.path"
          :to="page.path"
          class="technique-entry"
        >
          <span class="tier-mark">{{ page.tier }}</span>
          <span>
            <strong>{{ page.title }}</strong>
            <small>{{ page.discipline }} · {{ page.kind }}</small>
          </span>
          <UIcon name="i-lucide-arrow-up-right" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
