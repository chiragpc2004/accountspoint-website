# Accounts Point website

Marketing site for [Accounts Point](https://accountspoint.com), built with Astro and TypeScript on the taste-skill design kit, and hosted on Vercel. The site is the home page (`/`), one page per service (`/services/<slug>`), a How we work page, and small Privacy and Terms pages; old URLs redirect to the matching page or section (`astro.config.mjs`).

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # production build into .vercel/output
pnpm check      # type and content checks
```

Requires Node 22+ and pnpm.

## Where things live

| What                                              | Where                                                                                                     |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Company facts (phones, address, stats, countries) | `src/data/company.ts`                                                                                     |
| Services list and partners                        | `services` and `team` in `src/data/company.ts`; each service also gets its own page at `/services/<slug>` |
| Testimonials                                      | `src/data/testimonials.ts`                                                                                |
| Software and client logos                         | `src/assets/logos/` + `src/data/logos.ts`                                                                 |
| Company logo (placeholder)                        | `src/assets/brand/logo.png`, used by `src/components/Nav.astro`                                           |
| The home page                                     | `src/pages/index.astro`                                                                                   |
| A service page's layout                           | `src/pages/services/[slug].astro`                                                                         |
| How we work page                                  | `src/pages/how-we-work.astro`                                                                             |
| Palette and fonts                                 | the `:root` block in `src/layouts/Page.astro`                                                             |
| Design kit (do not edit; copied from taste-skill) | `public/assets/`                                                                                          |
| Contact form handler                              | `src/pages/api/contact.ts`                                                                                |

### Common edits

- **Change a number** (clients, years, reply time): edit `src/data/company.ts` once and the page updates.
- **Swap in the new logo:** add `logo.svg` to `src/assets/brand/` and change the import in `src/components/Nav.astro`.
- **Rename a service's slug:** add a redirect from the old URL in `astro.config.mjs`.
- **Add partner portraits:** replace the initials block in the `#team` section of `src/pages/index.astro` with an `<img>` (4:5).

## Environment variables (Vercel → Settings → Environment Variables)

| Variable             | Purpose                                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `RESEND_API_KEY`     | Required for the contact form to send email ([resend.com](https://resend.com)). Without it the form shows an "email us" fallback.                                  |
| `CONTACT_TO_EMAIL`   | Where submissions go. Default `info@accountspoint.com`.                                                                                                            |
| `CONTACT_FROM_EMAIL` | Verified sender address, e.g. `Accounts Point <website@accountspoint.com>`.                                                                                        |
| `SITE_URL`           | Leave unset on vercel.app (pages are `noindex`). Set to `https://accountspoint.com` when the domain moves; this turns on search indexing and fixes canonical URLs. |

## Workflow

1. Branch from `main` (`feat/…`, `fix/…`, `content/…`).
2. Open a pull request. CI runs the checks and Vercel posts a preview link.
3. Review the preview, then squash-merge. `main` deploys to production.

## Moving to accountspoint.com

1. Add `accountspoint.com` and `www.accountspoint.com` to the Vercel project (Settings → Domains), with www redirecting to the bare domain.
2. Set `SITE_URL=https://accountspoint.com` and redeploy.
3. Update DNS at the registrar to the records Vercel shows.
4. Verify the site in Google Search Console and submit `/sitemap-index.xml`.
