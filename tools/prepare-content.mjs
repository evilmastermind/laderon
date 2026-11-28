import { mkdir, readFile, readdir, writeFile, rm } from 'node:fs/promises'
import { dirname, join, posix } from 'node:path'

// Campaign Markdown stays authoritative. Only generated website copies are rewritten.
const root = new URL('../', import.meta.url)
const output = new URL('../.campaign-content/', import.meta.url)
const overview = await readFile(new URL('README.md', root), 'utf8')
const disciplines = [
  ...overview.matchAll(
    /\| \[([^\]]+)\]\(disciplines\/([^/]+)\/README.md\) \| ([^|]+) \| ([^|]+) \|/g,
  ),
]
const sources = ['README.md', 'rules/Initiation.md', 'rules/Sources.md']

for (const entry of await readdir(new URL('disciplines/', root), {
  withFileTypes: true,
})) {
  if (entry.isDirectory()) {
    for (const file of await readdir(
      new URL(`disciplines/${entry.name}/`, root),
    )) {
      if (file.endsWith('.md')) {
        sources.push(`disciplines/${entry.name}/${file}`)
      }
    }
  }
}

function destination(source) {
  return source
    .replace(/^README.md$/, 'index.md')
    .replace(/^rules\/Initiation.md$/, 'initiation.md')
    .replace(/^rules\/Sources.md$/, 'credits.md')
    .replace(/\/README.md$/, '/index.md')
}

await rm(output, { recursive: true, force: true })

for (const source of sources) {
  let markdown = await readFile(new URL(source, root), 'utf8')
  const slug = source.split('/')[1] ?? 'overview'
  const discipline = disciplines.find((entry) => entry[2] === slug)
  const isDiscipline =
    source.startsWith('disciplines/') && source.endsWith('/README.md')
  const metadata = {
    title: markdown.match(/^# (.+)$/m)?.[1] ?? source,
    category: isDiscipline
      ? 'discipline'
      : source.startsWith('disciplines/')
        ? 'technique'
        : 'rules',
    slug,
    ...(discipline ? { ability: discipline[3].trim() } : {}),
    ...(isDiscipline ? { discipline: discipline[1] } : {}),
    ...(isDiscipline ? { description: discipline[4].trim() } : {}),
  }
  markdown = markdown.replace(/\]\(([^)]+)\)/g, (match, href) => {
    if (/^(?:[a-z]+:|\/|#)/i.test(href)) {
      return match
    }

    const [path, hash] = href.split('#')
    const target = posix.normalize(posix.join(dirname(source), path))

    if (!sources.includes(target)) {
      throw new Error(`Unresolved Markdown link in ${source}: ${href}`)
    }

    const url = destination(target)
      .replace(/(?:^|\/)index\.md$/, '')
      .replace(/\.md$/, '')
    return `](/art-of-the-blade${url ? `/${url}` : ''}${hash ? `#${hash}` : ''})`
  })
  const fields = Object.entries(metadata)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')

  if (markdown.startsWith('---\n')) {
    markdown = markdown.replace('---\n', `---\n${fields}\n`)
  } else {
    markdown = `---\n${fields}\n---\n\n${markdown}`
  }

  const target = join(output.pathname, destination(source))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, markdown)
}

console.log(
  `Prepared ${sources.length} campaign pages across ${disciplines.length} disciplines.`,
)
