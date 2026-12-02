# KSR Greens website

Next.js front end for **KSR Greens** (a KSR Homes project). The existing WordPress site at
[ksrgreens.in](https://ksrgreens.in) stays the CMS and is only ever **read** through its public
REST API — nothing here writes to WordPress.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict)
- Tailwind CSS 4
- No UI or animation libraries: motion is CSS plus a small IntersectionObserver reveal

## Run locally

Requires Node.js 20.9 or later.

```bash
cp .env.example .env.local   # defaults work as-is
npm install
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run lint`, `npm run build`, `npm start`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `WORDPRESS_API_URL` | WordPress REST API base, e.g. `https://ksrgreens.in/wp-json/wp/v2` |
| `WORDPRESS_SITE_URL` | WordPress site URL |
| `WORDPRESS_CF7_FORM_ID` | Contact Form 7 form that receives enquiries (`4190`) |
| `SITE_URL` | Public URL of this site, for canonical URLs, Open Graph and the sitemap |

No secrets are needed. Do not add WordPress passwords or Application Passwords.

## Where content comes from

| Content | Source |
| --- | --- |
| Home page copy, amenities, FAQs, project facts | `src/content/*.ts`, taken from the KSR Greens content PDF |
| About Us company story | WordPress page `ready-to-move-about-us-2` (falls back to a copy in `src/content/about.ts`) |
| Gallery images and intros | WordPress pages `indoor` and `outdoor`, matched to the media library |
| Logos and project renders | WordPress media library (`ksrgreens.in/wp-content/uploads/…`) |

WordPress responses are cached for an hour (`"use cache"` + `cacheLife("hours")`), so edits made in
WordPress appear on the site within about an hour without a redeploy.

## Project structure

```
src/
  app/            routes (/, /about, /gallery), metadata, sitemap, robots
  components/     layout, home, about, gallery and shared components
  content/        typed copy from the content PDF and confirmed site facts
  lib/            WordPress API client, response types, content mappers
```
