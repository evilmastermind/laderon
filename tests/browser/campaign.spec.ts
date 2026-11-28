import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readdir } from 'node:fs/promises'

test('home introduces the codex and navigates to every discipline', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Campagna «#8975»',
  )
  await expect(page.locator('.campaign-intro')).toContainText(
    'Circa trecento anni fa',
  )
  await page.screenshot({
    path: `artifacts/home-${testInfo.project.name}.png`,
    fullPage: true,
  })
  await page
    .locator('main')
    .getByRole('link', { name: 'Art of the Blade', exact: true })
    .click()
  await expect(page.locator('.discipline-card')).toHaveCount(22)
  await expect
    .poll(() =>
      page
        .locator('.discipline-card img')
        .first()
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0)
  expect(errors).toEqual([])
})

test('library filters disciplines and searches techniques', async ({
  page,
}, testInfo) => {
  await page.goto('/art-of-the-blade', { waitUntil: 'networkidle' })
  await page
    .getByRole('combobox', { name: 'Filter by associated ability' })
    .click()
  await page.getByRole('option', { name: 'Constitution', exact: true }).click()
  await expect(page.locator('.discipline-card')).toHaveCount(2)
  await page
    .getByRole('combobox', { name: 'Filter by associated ability' })
    .click()
  await page.getByRole('option', { name: 'All abilities', exact: true }).click()
  await page
    .getByRole('textbox', { name: 'Search disciplines and techniques' })
    .fill('Solar Sting')
  await expect(page.locator('.technique-entry')).toHaveCount(1)
  await page.locator('.technique-entry').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Solar Sting',
  )
  await expect(page.locator('.campaign-prose')).toContainText(
    'Difficult Terrain',
  )
  await page.screenshot({
    path: `artifacts/technique-${testInfo.project.name}.png`,
    fullPage: true,
  })
  await page
    .getByRole('link', { name: 'Discipline rules', exact: true })
    .click()
  await expect(
    page.getByRole('tabpanel', { name: 'Overview & rules' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Discipline Rules', exact: true }),
  ).toBeVisible()
})

test('discipline has working tier and kind filters, rules and keyboard tabs', async ({
  page,
}, testInfo) => {
  await page.goto('/art-of-the-blade/disciplines/scarlet-throne')
  await expect(
    page.getByRole('tab', { name: 'Overview & rules' }),
  ).toHaveAttribute('aria-selected', 'true')
  await expect(
    page.getByRole('heading', { name: 'Favored Weapons', exact: true }),
  ).toBeVisible()
  await page.getByRole('tab', { name: 'Techniques' }).click()
  await expect(page.locator('.technique-entry')).toHaveCount(33)
  await page.getByRole('combobox', { name: 'Filter by tier' }).click()
  await page.getByRole('option', { name: 'Tier 1', exact: true }).click()
  await expect(page.locator('.technique-entry')).toHaveCount(6)
  await page.getByRole('combobox', { name: 'Filter by technique type' }).click()
  await page.getByRole('option', { name: 'Stance', exact: true }).click()
  await expect(page.locator('.technique-entry')).toHaveCount(2)
  await page.screenshot({
    path: `artifacts/discipline-${testInfo.project.name}.png`,
    fullPage: true,
  })
  await page.getByRole('tab', { name: 'Overview & rules' }).click()
  await expect(
    page.getByRole('heading', { name: 'Favored Weapons', exact: true }),
  ).toBeVisible()
  await page.getByRole('tab', { name: 'Overview & rules' }).press('ArrowLeft')
  await expect(page.getByRole('tab', { name: 'Techniques' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
})

test('global search opens by shortcut and follows a result', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.keyboard.press('/')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page
    .getByRole('textbox', { name: 'Search campaign content' })
    .fill('Grasp of the Goddess')
  await page
    .getByRole('dialog')
    .getByRole('link', { name: /Grasp of the Goddess/ })
    .click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Grasp of the Goddess',
  )
  await expect(page.getByRole('dialog')).not.toBeVisible()
})

test('phone navigation and document layouts fit the viewport', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'phone') {
    await page.goto('/')
    await page.getByRole('button', { name: 'Toggle navigation' }).click()
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Art of the Blade' })
      .click()
    await expect(
      page.getByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeVisible()
  }

  for (const path of [
    '/',
    '/art-of-the-blade',
    '/art-of-the-blade/initiation',
    '/art-of-the-blade/credits',
    '/art-of-the-blade/disciplines/iron-tortoise',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
      path,
    ).toBe(true)
  }

  await page.goto('/art-of-the-blade/initiation')
  await page.screenshot({
    path: `artifacts/initiation-${testInfo.project.name}.png`,
    fullPage: true,
  })
})

test('representative pages meet automated accessibility checks', async ({
  page,
}) => {
  for (const path of [
    '/',
    '/art-of-the-blade',
    '/art-of-the-blade/initiation',
    '/art-of-the-blade/disciplines/scarlet-throne',
  ]) {
    await page.goto(path)
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    expect(
      result.violations,
      `${path}: ${JSON.stringify(result.violations.map((entry) => ({ id: entry.id, nodes: entry.nodes.map((node) => node.target) })))}`,
    ).toEqual([])
  }
})

test('every campaign page and portrait exists in the production build', async ({
  request,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'desktop',
    'One exhaustive route audit is enough.',
  )
  test.setTimeout(180_000)
  const paths: string[] = []

  async function collect(directory: string, prefix = '') {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        await collect(`${directory}/${entry.name}`, `${prefix}${entry.name}/`)
      } else if (entry.name.endsWith('.md')) {
        paths.push(
          `/art-of-the-blade/${prefix}${entry.name.replace(/\.md$/, '')}`.replace(
            /\/index$/,
            '',
          ),
        )
      }
    }
  }

  await collect('.campaign-content')
  expect(paths).toHaveLength(784)
  const pending = [...paths]
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (pending.length) {
        const path = pending.shift()!
        const response = await request.get(path)
        expect(response.status(), path).toBe(200)
        expect(await response.text(), path).toContain('<h1')
      }
    }),
  )

  for (const name of await readdir('public/images/disciplines')) {
    expect(
      (await request.get(`/images/disciplines/${name}`)).status(),
      name,
    ).toBe(200)
  }

  expect((await request.get('/api/health')).status()).toBe(200)
  expect((await request.get('/art-of-the-blade/unknown-page')).status()).toBe(
    404,
  )
})

test('overview is the main page, with cards and initiation rules', async ({
  page,
  request,
}, testInfo) => {
  const redirect = await request.get('/art-of-the-blade/overview', {
    maxRedirects: 0,
  })
  expect(redirect.status()).toBe(301)
  expect(redirect.headers().location).toBe('/art-of-the-blade')
  await page.goto('/art-of-the-blade', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Art of the Blade',
  )
  await expect(page.locator('main')).toContainText(
    'Martial classes for D&D 2024. Choose one discipline',
  )
  await expect(
    page.getByRole('link', { name: 'Initiation rules', exact: true }),
  ).toHaveClass(/initiation-button/)
  await expect(page.locator('main table')).toHaveCount(0)
  await expect(page.locator('.discipline-card')).toHaveCount(22)
  await expect(page.locator('.card-ability').first()).toHaveText('Charisma')
  expect(
    Number.parseFloat(
      await page
        .locator('.card-ability')
        .first()
        .evaluate((element) => getComputedStyle(element).fontSize),
    ),
  ).toBeGreaterThanOrEqual(13)
  await page.screenshot({
    path: `artifacts/overview-${testInfo.project.name}.png`,
    fullPage: true,
  })
  await page
    .getByRole('link', { name: 'Initiation rules', exact: true })
    .click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Initiation')
})
