# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site for Accounts Point (outsourced accounting): Astro 7 + TypeScript, static output, hosted on Vercel. Node 22, pnpm.

## Commands

```bash
pnpm dev                          # http://localhost:4321
pnpm check                        # astro check: types and .astro templates
pnpm exec prettier --check .      # format check (CI runs this); `pnpm format` to fix
pnpm build                        # builds into .vercel/output (not dist/)
pnpm map                          # regenerate src/data/world-dots.json (see scripts/world-dots.mjs)
```

There is no test suite. CI (`.github/workflows/ci.yml`) runs check, prettier check, build, then lychee in offline mode over `.vercel/output/static/**/*.html` to catch broken internal links and images. Run the same sequence before calling a change done; a renamed section id or service slug will fail the link check.

## Architecture

- **Pages:** `src/pages/index.astro` is the main one-page site (hero, services, team, testimonials, careers, `#consult` booking form). Also `how-we-work.astro`, `services/[slug].astro` (one page per entry in `services`, via `getStaticPaths`), and `privacy`, `terms` and `404` (all on `layouts/Doc.astro`).
- **Data drives content:** `src/data/company.ts` holds company facts, stats, countries, the `services` array (slug, title, SEO, copy for each service page), `software`, and `team`. Change those facts, numbers and service copy there, not in templates. The How we work page and the home page's section text are written inline in their page files, so edit those there. Logos are mapped in `src/data/logos.ts`; testimonials in `src/data/testimonials.ts`.
- **Layouts:** `src/layouts/Page.astro` is the base layout. It loads the design kit, defines the palette and fonts in its `:root` block, sets meta/OG/JSON-LD, and controls indexing. Pages inject page-specific CSS and JSON-LD through `<Fragment slot="head">`; most styling lives in inline `<style is:inline>` blocks inside each page. `src/layouts/Doc.astro` wraps Page and adds the nav, footer and a heading for the small document pages (Privacy, Terms, 404), so don't add those again in those pages.
- **Design kit in `public/assets/`:** copied from taste-skill; **do not edit** (it is also prettier-ignored). It supplies the CSS system plus runtime JS (`system.js` handles nav, forms with `data-endpoint`, tabs etc.; `motion/`, `layout/`, `moments/`). Scroll "moments" are opted into with `data-moment="<id>"` in markup and the `moments` prop on `Page`. Adapt the site to the kit's classes and conventions rather than changing the kit. `compressHTML: false` is deliberate: the kit relies on whitespace between inline elements.
- **Contact form:** `src/pages/api/contact.ts` is the only server code (`prerender = false`, runs as a Vercel function). It validates, honeypots on the `website` field, and sends via Resend's HTTP API. Without `RESEND_API_KEY` it returns 503 and the form shows an "email us" fallback. Service pages link to `/?service=<name>#consult` to preselect the service in the home page's form.
- **Indexing is gated on `SITE_URL`:** `astro.config.mjs` uses it as `site`. Only when the hostname is `accountspoint.com` do pages drop `noindex`, emit canonicals, and `robots.txt.ts` allow crawling. Leave it unset for the vercel.app staging deployment.
- **Redirects:** old URLs from the previous site map to sections/service pages in `astro.config.mjs`. When renaming a service slug, add a redirect from the old one.
- **Hero map:** `HeroMap.astro` reads the precomputed `src/data/world-dots.json`; edit the crop/spacing in `scripts/world-dots.mjs` and run `pnpm map` rather than editing the JSON.

## Conventions

- Prettier: single quotes, 100 columns, `prettier-plugin-astro`.
- Branches `feat/…`, `fix/…`, `content/…`, `docs/…`; PRs get a Vercel preview and are squash-merged; `main` deploys to production.
- Commit subjects name the area then describe the change in plain words, e.g. `Hero: tighten spacing so the carousel and foot fit one screen`.
- Copy comes from the client's documents (Services, How we work); keep wording as given unless asked to change it.
