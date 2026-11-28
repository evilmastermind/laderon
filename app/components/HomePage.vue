<script setup lang="ts">
const { data: campaign } = await useAsyncData('campaign-intro', () =>
  queryCollection('campaign').first(),
)
useHead({ htmlAttrs: { lang: 'it' } })
useSeoMeta({
  title: 'Campagna #8975 | Tariaj',
  description: 'Appunti e regole per la nostra campagna a Tariaj.',
})
</script>

<template>
  <div class="campaign-home" lang="it">
    <header class="campaign-cover">
      <img
        src="/images/laderon-wasteland.webp"
        alt="Le rovine di Tariaj tra le dune del deserto"
        width="1536"
        height="1024"
        fetchpriority="high"
      />
      <div class="wrap campaign-cover-copy">
        <p class="eyebrow">TARIAJ</p>
        <h1>{{ campaign?.title ?? 'Campagna «#8975»' }}</h1>
        <p class="campaign-cover-note">
          {{ campaign?.ruleset }} · {{ campaign?.location }}
        </p>
      </div>
    </header>
    <div class="wrap campaign-home-layout">
      <article v-if="campaign" class="campaign-prose campaign-intro">
        <ContentRenderer :value="campaign" />
      </article>
      <aside class="campaign-reference" aria-label="Riferimenti della campagna">
        <section>
          <h2>Al tavolo</h2>
          <dl>
            <div>
              <dt>Regole</dt>
              <dd>{{ campaign?.ruleset }}</dd>
            </div>
            <div>
              <dt>Livello iniziale</dt>
              <dd>{{ campaign?.startingLevel }}</dd>
            </div>
            <div>
              <dt>Specie</dt>
              <dd>{{ campaign?.species.join(', ') }}</dd>
            </div>
            <div>
              <dt>Si parte da</dt>
              <dd>{{ campaign?.location }}</dd>
            </div>
          </dl>
        </section>
        <section class="campaign-rule-links">
          <h2>Regole di gioco</h2>
          <NuxtLink to="/art-of-the-blade">
            Art of the Blade
            <UIcon name="i-lucide-arrow-right" />
          </NuxtLink>
          <p>Discipline marziali, manovre e stance.</p>
          <NuxtLink to="/art-of-the-blade/initiation">
            Regole di iniziazione
            <UIcon name="i-lucide-arrow-up-right" />
          </NuxtLink>
          <NuxtLink to="/art-of-the-blade/credits">
            Fonti e crediti
            <UIcon name="i-lucide-arrow-up-right" />
          </NuxtLink>
        </section>
      </aside>
    </div>
  </div>
</template>
