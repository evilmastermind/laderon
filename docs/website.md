# Tariaj campaign website (Laderon repository)

Nuxt 4, Nuxt UI 4 and Nuxt Content 3. Node 24.18.0 and pnpm 12.14.0 match the sibling Monstershuffler repository. Fonts and illustrations are served locally.

## Local development

```sh
mise install
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. `pnpm typecheck`, `pnpm build` and `pnpm test:browser` run the checks. The browser suite starts the production server, so build first. Install Chromium with `pnpm exec playwright install chromium` if it is missing.

## Editing the campaign

Keep editing `README.md`, `disciplines/**/*.md` and `rules/*.md`. These remain the source of truth. `tools/prepare-content.mjs` creates ignored `.campaign-content` copies for Nuxt Content and resolves Markdown links to website URLs. It runs before development, type checking and production builds. After changing campaign content during development, run `pnpm content:prepare` (Nuxt Content watches the generated copies). Restart development after removing or renaming files.

The homepage reads the campaign introduction from `content/campaign.md`, including its table reference metadata. The owner-supplied Italian introduction is preserved there. The discipline library derives descriptions and abilities from the existing README table. Technique metadata comes from existing frontmatter. New disciplines also need a WebP illustration in `public/images/disciplines/<slug>.webp`.

The homepage is a campaign handout for friends, with the Italian introduction and simple reference links. The Art of the Blade overview is the main `/art-of-the-blade` page. Its README content is rendered through Nuxt Content, replacing the discipline table with the searchable illustrated card library. The old `/art-of-the-blade/overview` URL redirects to it. The site also includes initiation rules, credits, every discipline, and every technique. Search works across the full codex. Discipline pages open on Overview & rules by default; technique lists remain available in the Techniques tab and filter by name, tier and type. Ability badges on cards use larger text against a contrasting background. Source credits remain accessible from the footer and sidebar.

## Artwork

The built-in image generation tool produced the original illustrations. The final direction keeps full-body poses and a balanced human cast: varied ages, skin tones, builds and natural wear, including some conventionally attractive white characters. Prompts are in `artwork-prompts.json`.

Images live in `public/images/`: the landscape hero is 1536 pixels wide; discipline portraits are 800 pixels wide. WebP compression, explicit dimensions, and lazy loading on cards keep delivery light. Fonts are packaged locally; no external font or analytics services are used.

## Coolify on Hetzner

References inspected: `../monstershuffler/mise.toml`, `packages/frontend/package.json`, `packages/frontend/nuxt.config.ts`, and `docs/operations/coolify.md`. That checkout has no frontend Dockerfile, Nixpacks file or GitHub Actions pipeline to copy verbatim. This repository adapts its pinned toolchain, independent frontend build and Nitro Node server conventions. Its monorepo contract builds, backend release jobs and database services do not apply here.

Create a separate application on the same Hetzner server as Monstershuffler. This site needs its own domain and resource; it does not share the existing frontend's container or port mapping.

The Dockerfile option below is the locally verified path and pins Node 24.18.0 exactly. The Nixpacks configuration is also provided for the workflow used by the sibling frontend; its resolved Node patch version must be checked in Coolify.

### Nixpacks application

1. Connect this Git repository and choose the deployment branch.
2. Select **Nixpacks**, base directory `/`. The checked-in `nixpacks.toml` specifies the install, build and start commands.
3. If overriding commands in Coolify: install `npm install --global pnpm@12.14.0 && pnpm install --frozen-lockfile --prod=false`, build `pnpm build`, start `node .output/server/index.mjs`.
4. Use Node 24, internal port **3000**, `NITRO_HOST=0.0.0.0`, `NITRO_PORT=3000`, and `NODE_ENV=production`.
5. Assign the chosen HTTPS domain. Configure the health check as GET `/api/health`, port 3000, expected status 200.
6. Deploy. Check the homepage, library, a discipline, a technique, search, and credits on the real domain.

### Dockerfile (verified locally)

Choose **Dockerfile**, base directory `/`, Dockerfile `/Dockerfile`, internal port 3000. The multistage image includes the built content database and runs as the non-root Node user. Alternatively choose Docker Compose and `deploy/coolify/compose.yml`; the build context is `.` because Coolify uses the repository root as its project directory, matching Monstershuffler's convention. Assign the domain only to `laderon` on port 3000. No host port binding is necessary.

No external database, secrets or persistent volumes are required. Nuxt Content packages its generated database in the production output; content changes rebuild and redeploy the application. No live Coolify resource has been created or changed by this implementation.

## Private access

The site is intended for the campaign group. It sends `noindex, nofollow` and disallows crawling in `robots.txt`. These discourage indexing; they do not restrict access. Before deploying to a public domain, configure authentication at the reverse proxy or keep the application on a private network. No accounts or shared password have been configured in this repository.

Deployment references: [Coolify Nixpacks](https://coolify.io/docs/applications/builds/nixpacks/overview), [Node version selection](https://coolify.io/docs/applications/builds/nixpacks/node-versioning), and [pnpm install options](https://pnpm.io/cli/install). The Nixpacks install explicitly includes development dependencies because fonts, icons and build-time tools are required during compilation.

## Local verification (2026-11-28)

- Frozen dependency install passed with the pinned package manager.
- The production Docker build passed, including TypeScript checking and content validation.
- Playwright ran against the non-root Docker container: 15 passed; the duplicate phone route audit was intentionally skipped.
- All 784 Art of the Blade pages and all 22 portrait URLs returned 200. Unknown content returned 404; `/api/health` returned 200.
- Homepage, library, initiation and discipline pages passed automated WCAG A/AA checks at desktop and phone sizes. Desktop and phone screenshots were visually reviewed.
- The consolidated overview, legacy URL redirect, prominent initiation button, and default Overview & rules tab passed desktop and phone checks.
- Screenshots: `artifacts/overview-desktop.png`, `artifacts/overview-phone.png`, `artifacts/home-desktop.png`, `artifacts/home-phone.png`, and the corresponding discipline, technique and initiation captures. Artwork overview: `artifacts/artwork-contact-sheet.png`.
- Coolify deployment and the Nixpacks image have not been executed. Configure private access before public-domain deployment.
