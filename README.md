# alandiza.tech — Personal Website

Portfolio site for Angelo Francis Landiza: a home page and three case studies.
Built with Next.js (App Router), Tailwind CSS v4, and TypeScript, in the
Hearth design system's Evening theme (dark only). Fonts are self-hosted through
`@fontsource`, so the build needs no network access to Google Fonts.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

Short, structured content lives in **`lib/site.ts`**: contact links, the
"Now" strip, experience, the smaller projects, education, coursework and tools.
Longer prose with inline links sits beside its markup:

- home page sections in `components/sections/`
- case studies in `app/work/<slug>/page.tsx`

To add a case study, add it to `caseStudies` in `lib/site.ts` (that feeds the
sitemap and the "next case study" link), create its page under `app/work/`,
and put its images in `public/work/`.

Colours, type, radii, shadows and motion are Hearth tokens, declared once in
`app/globals.css` under `@theme`.

The resume served at `/Angelo-Landiza-Resume.pdf` is `public/Angelo-Landiza-Resume.pdf`.
Replace that file to update it (the copy on the site intentionally omits the
phone number).

## Deploying to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import this repository. Vercel auto-detects Next.js — no configuration
   needed. Click **Deploy**.
3. Every push to the production branch redeploys automatically; other
   branches get preview URLs.

### Custom domain

1. Buy the domain (Vercel sells domains under **Project → Settings →
   Domains**, or use Namecheap/Cloudflare/Porkbun).
2. In the Vercel project: **Settings → Domains → Add**, enter the domain.
3. If bought elsewhere, add the DNS records Vercel shows you (an `A` record
   to `76.76.21.21`, or a `CNAME` to `cname.vercel-dns.com` for `www`).
   HTTPS is provisioned automatically.
4. Update `url` in `lib/site.ts` to the final domain so SEO metadata,
   `sitemap.xml`, and `robots.txt` point at the right place.

## Structure

```
app/            layout, home page, global styles, OG image, sitemap, robots
app/work/       one folder per case study
components/     nav, footer, scroll reveal, case-study layout, diagrams
components/sections/   home page sections
lib/site.ts     structured site content
public/         resume PDF
public/work/    case-study images
```
