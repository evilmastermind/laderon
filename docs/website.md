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

Create a separate application on the same Hetzner server as Monstershuffler. This site has its own application and route; it does not share the existing frontend's container or port mapping. A temporary IP-based address can be used before adding a domain.

The Dockerfile option below is the locally verified path and pins Node 24.18.0 exactly. The Nixpacks configuration is also provided for the workflow used by the sibling frontend; its resolved Node patch version must be checked in Coolify.

### Nixpacks application

1. Connect this Git repository and choose the deployment branch.
2. Select **Nixpacks**, base directory `/`. The checked-in `nixpacks.toml` specifies the install, build and start commands.
3. If overriding commands in Coolify: install `npm install --global pnpm@12.14.0 && pnpm install --frozen-lockfile --prod=false`, build `pnpm build`, start `node .output/server/index.mjs`.
4. Use Node 24, internal port **3000**, `NITRO_HOST=0.0.0.0`, `NITRO_PORT=3000`, and `NODE_ENV=production`.
5. Assign the chosen HTTPS domain. Configure the health check as GET `/api/health`, port 3000, expected status 200.
6. Deploy. Check the homepage, library, a discipline, a technique, search, and credits on the real domain.

### Dockerfile (verified locally)

Choose **Dockerfile**, base directory `/`, Dockerfile `/Dockerfile`, internal port 3000. Leave the Coolify dashboard Healthcheck disabled to preserve the image's Node-based `HEALTHCHECK`. The dashboard HTTP check overrides that instruction and requires curl or wget inside the final image. The multistage image includes the built content database and runs as the non-root Node user. Alternatively choose Docker Compose and `deploy/coolify/compose.yml`; the build context is `.` because Coolify uses the repository root as its project directory, matching Monstershuffler's convention. Assign the domain only to `laderon` on port 3000. No host port binding is necessary.

No external database, secrets or persistent volumes are required. Nuxt Content packages its generated database in the production output; content changes rebuild and redeploy the application. The live Coolify deployment is recorded below.

## Private access

The site is intended for the campaign group and is currently publicly reachable without a password at the HTTPS address below. It sends `noindex, nofollow` and disallows crawling in `robots.txt`. These discourage indexing; they do not restrict access. Before deploying to a public domain, configure authentication at the reverse proxy or keep the application on a private network. No accounts or shared password have been configured in this repository.

Deployment references: [Coolify Nixpacks](https://coolify.io/docs/applications/builds/nixpacks/overview), [Node version selection](https://coolify.io/docs/applications/builds/nixpacks/node-versioning), and [pnpm install options](https://pnpm.io/cli/install). The Nixpacks install explicitly includes development dependencies because fonts, icons and build-time tools are required during compilation.

## Local verification (2026-11-28)

- Frozen dependency install passed with the pinned package manager.
- The production Docker build passed, including TypeScript checking and content validation.
- Playwright ran against the non-root Docker container: 15 passed; the duplicate phone route audit was intentionally skipped.
- All 784 Art of the Blade pages and all 22 portrait URLs returned 200. Unknown content returned 404; `/api/health` returned 200.
- Homepage, library, initiation and discipline pages passed automated WCAG A/AA checks at desktop and phone sizes. Desktop and phone screenshots were visually reviewed.
- The consolidated overview, legacy URL redirect, prominent initiation button, and default Overview & rules tab passed desktop and phone checks.
- Screenshots: `artifacts/overview-desktop.png`, `artifacts/overview-phone.png`, `artifacts/home-desktop.png`, `artifacts/home-phone.png`, and the corresponding discipline, technique and initiation captures. Artwork overview: `artifacts/artwork-contact-sheet.png`.
- The Nixpacks image has not been executed. The Dockerfile deployment is live and was verified as recorded below.


## Live deployment (2026-11-28)

- Site: https://laderon.monstershuffler.com
- Coolify: https://coolify.monstershuffler.com
- Project: Laderon (`650ynzexpfumtrxthjbhnh1i`), production environment.
- Application: Laderon (`ifzzclqrjkg67fkgtqcnakvg`).
- Server: the existing Hetzner/Coolify host (`x8kocwcgg408okowks4sk44w`). Existing Monstershuffler applications were left unchanged.
- Source: https://github.com/evilmastermind/laderon, branch `main`.
- Verified revision: `b351c5bfc2ba53c0acae4daa6705145113699513`.
- Successful HTTPS deployment: `ipmqf0yz8s525wsvksvtw3rm`.
- Build pack: Dockerfile, `/Dockerfile`, internal port 3000, no host port mapping. The proxy routes `laderon.monstershuffler.com` to this application. The old IP route has been removed.
- Health: `running:healthy`. The image's Node `HEALTHCHECK` probes `/api/health`; the Coolify dashboard HTTP override is disabled.
- Updates: use Deploy in Coolify to fetch and deploy `main`. Automatic deployment on GitHub push is not configured.
- Live verification: homepage, overview, initiation and a discipline returned 200. Desktop and phone browser checks passed, including filters, technique search, global search, default rules tab, legacy overview redirect and WebP delivery. No browser exceptions were recorded. `/api/health` returned `{"status":"ok"}`. The existing Monstershuffler frontend also returned 200.
- HTTPS uses a verified Let's Encrypt certificate, with renewal managed by Coolify/Traefik. The observed certificate expires on 2027-02-26. HTTP requests permanently redirect (301) to HTTPS, preserving paths and query strings. TLS 1.3 was verified, and the former HTTP IP route returns 404. Authentication is not enabled; `noindex` and `robots.txt` discourage indexing but do not restrict visitors.
- The Coolify API credential remains in the ignored local `.env.coolify`; it is excluded from Git and Docker build contexts.

### DNS and certificate issuance

The domain's A record resolves to `178.156.151.42` on all four authoritative nameservers. The first certificate requests failed because a Let's Encrypt secondary validation resolver still saw NXDOMAIN after the record was created. This PC also held a negative DNS cache entry; `resolvectl flush-caches` restored local resolution. After DNS was consistent, restarting only Laderon retriggered certificate issuance successfully. No shared proxy configuration or other application was changed.
