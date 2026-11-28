export default defineAppConfig({
  ui: {
    colors: { primary: 'amber', neutral: 'stone' },
    button: {
      slots: { base: 'rounded-none cursor-pointer font-medium' },
      variants: {
        size: {
          md: { base: 'text-base/6' },
          lg: { base: 'text-base/6' },
          xl: { base: 'text-lg/7' },
        },
      },
    },
    input: { slots: { base: 'rounded-none' } },
    select: {
      slots: { base: 'rounded-none' },
      variants: {
        size: {
          md: { item: 'text-base/6' },
          lg: { item: 'text-base/6' },
          xl: { item: 'text-lg/7' },
        },
      },
    },
    modal: { slots: { title: 'text-xl', description: 'text-base' } },
  },
})
