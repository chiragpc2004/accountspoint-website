# Accounts Point website

Marketing site for [Accounts Point](https://accountspoint.com), built with Astro, TypeScript and Tailwind CSS, and hosted on Vercel.

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # production build into .vercel/output
pnpm check      # type and content checks
```

Requires Node 22+ and pnpm.

## Where things live

| What                                                       | Where                                                            |
| ---------------------------------------------------------- | ---------------------------------------------------------------- |
| Company facts (phones, address, stats, prices, countries)  | `src/data/company.ts`                                            |
| Services (one Markdown file each; the filename is the URL) | `src/content/services/*.md`                                      |
| Team bios                                                  | `src/content/team/*.md`                                          |
| Testimonials                                               | `src/data/testimonials.ts`                                       |
| Software and client logos                                  | `src/assets/logos/` + `src/data/logos.ts`                        |
| Company logo (placeholder)                                 | `src/assets/brand/logo.png`, used by `src/components/Logo.astro` |
| Design tokens (colours, fonts)                             | `src/styles/global.css` (`@theme` block)                         |
| Open job roles                                             | `openings` list at the top of `src/pages/careers.astro`          |
| Contact form handler                                       | `src/pages/api/contact.ts`                                       |
| Redirects from old URLs                                    | `astro.config.mjs`                                               |

### Common edits

- **Add a service:** copy a file in `src/content/services/`, rename it (the name becomes `/services/<name>`), and edit the front matter. The build fails if a required field is missing.
- **Change a number** (years, clients, prices): edit `src/data/company.ts` once and every page updates.
- **Swap in the new logo:** add `logo.svg` to `src/assets/brand/` and change the import in `src/components/Logo.astro`.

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
