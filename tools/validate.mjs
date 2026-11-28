import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = join(root, 'disciplines');
const typeOrder = ['Strike', 'Boost', 'Counter', 'Stance', 'Untyped'];
const problems = [];

function* markdownFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* markdownFiles(path);
    else if (entry.name.endsWith('.md')) yield path;
  }
}

const headingSlug = (heading) => heading.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-');
const markdown = new Map([...markdownFiles(root)].map(path => [path, readFileSync(path, 'utf8')]));
for (const [path, body] of markdown) {
  for (const [, link, anchor] of body.matchAll(/\]\(([^\s)]+\.md)(?:#([^)]*))?\)/g)) {
    const target = resolve(dirname(path), decodeURIComponent(link));
    const linked = markdown.get(target);
    if (linked === undefined) problems.push(`${path}: unresolved link ${link}`);
    else if (anchor && ![...linked.matchAll(/^#+ (.+)$/gm)].some(([, heading]) => headingSlug(heading) === anchor)) {
      problems.push(`${path}: unresolved heading ${link}#${anchor}`);
    }
  }
}

const folders = readdirSync(catalog, { withFileTypes: true }).filter(entry => entry.isDirectory());
let total = 0;
for (const { name } of folders) {
  const folder = join(catalog, name);
  const index = markdown.get(join(folder, 'README.md'));
  if (!index) {
    problems.push(`${name}: missing discipline index`);
    continue;
  }
  const title = /^# (.+)$/m.exec(index)?.[1];
  const profile = /^## Associated Ability\n\n\*\*(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma)\.\*\* [^\n]+\n\n## Favored Weapons\n\n[^\n]+/m.exec(index);
  if (!profile) problems.push(`${name}: missing associated ability or favored weapons`);
  const saves = /^- \*\*Saving Throws\.\*\* (Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) and (Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma)\.$/m.exec(index);
  if (!saves || saves[1] === saves[2] || (profile && !saves.slice(1).includes(profile[1]))) {
    problems.push(`${name}: invalid saving throw proficiencies`);
  }
  const skills = /^- \*\*Skills\.\*\* Choose two from ([^.]+)\.$/m.exec(index)?.[1].split(/, (?:and )?/);
  if (!skills || new Set(skills).size !== 5 || skills.length !== 5) {
    problems.push(`${name}: expected five distinct skill choices`);
  }
  const home = markdown.get(join(root, 'README.md')) ?? '';
  if (profile && !home.includes(`](disciplines/${name}/README.md) | ${profile[1]} | `)) {
    problems.push(`${name}: home page ability does not match the discipline page`);
  }
  const notes = new Map();
  for (const [path, body] of markdown) {
    if (dirname(path) !== folder || basename(path) === 'README.md') continue;
    const tier = Number(/^tier: ([1-9])$/m.exec(body)?.[1]);
    const kind = /^kind: (.+)$/m.exec(body)?.[1];
    const discipline = /^discipline: "([^"]+)"$/m.exec(body)?.[1];
    const name = /^# (.+)$/m.exec(body)?.[1];
    if (discipline !== title || !tier || !typeOrder.includes(kind) || !name) {
      problems.push(`${path}: invalid catalog fields`);
    }
    const rules = body.split('## Effect\n\n')[1]?.trim();
    if (!rules) problems.push(`${path}: missing effect`);
    if (!/^- \*\*Activation\*\* .+/m.test(body)) problems.push(`${path}: missing activation`);
    notes.set(basename(path), { tier, kind, name });
  }
  total += notes.size;

  const seen = new Set();
  let currentTier = 0;
  let previousType = -1;
  let previousTitle = '';
  for (const line of index.split('\n')) {
    const heading = /^## Tier ([1-9])$/.exec(line);
    if (heading) {
      const tier = Number(heading[1]);
      if (tier <= currentTier) problems.push(`${name}: tiers out of order`);
      currentTier = tier;
      previousType = -1;
      previousTitle = '';
    }
    const row = /^\| \[([^\]]+)\]\(([^)]+\.md)\) \| ([^|]+) \| (.+) \|$/.exec(line);
    if (!row) continue;
    const [, title, link, kind, summary] = row;
    const note = notes.get(link);
    if (!note || note.name !== title || note.kind !== kind || note.tier !== currentTier) {
      problems.push(`${name}: table row does not match ${link}`);
    }
    if (seen.has(link)) problems.push(`${name}: duplicate table row for ${link}`);
    if (/\bpending\b|see linked source details/i.test(summary)) problems.push(`${name}: placeholder table summary for ${link}`);
    seen.add(link);
    const type = typeOrder.indexOf(kind);
    if (type < previousType || (type === previousType && title.localeCompare(previousTitle) < 0)) {
      problems.push(`${name}: table row out of order for ${link}`);
    }
    previousTitle = title;
    previousType = type;
  }
  for (const note of notes.keys()) if (!seen.has(note)) problems.push(`${name}: missing table row for ${note}`);
}

if (folders.length !== 22) problems.push(`Expected 22 disciplines, saw ${folders.length}`);
if (total !== 759) problems.push(`Expected 759 catalog entries, saw ${total}`);
if (!existsSync(join(root, 'README.md'))) problems.push('Missing vault home');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${total} techniques and table summaries across ${folders.length} disciplines.`);
}
