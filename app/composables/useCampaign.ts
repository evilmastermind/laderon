export function useCampaign() {
  return useAsyncData('campaign-index', () =>
    queryCollection('blade')
      .select(
        'title',
        'description',
        'path',
        'category',
        'slug',
        'ability',
        'discipline',
        'tier',
        'kind',
      )
      .order('title', 'ASC')
      .all(),
  )
}

export function useCampaignSearch() {
  return useState('campaign-search-open', () => false)
}
