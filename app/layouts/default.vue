<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main"><slot /></main>
    <SiteFooter />
    <CampaignSearch />
  </div>
</template>
