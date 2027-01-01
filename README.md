# Nave Klil Hahoresh

A promotional website for the very talented Nave Klil Hahoresh, a polymath and a polyglot.

Live at **https://dohalnawee.com**

![The About page in English](docs/screenshot.png)

## Key features

- Translation to Hebrew, English and Korean with a single click, without AI or any kind of external library. The choice is remembered between visits.
- The whole page switches to right-to-left in Hebrew.
- A GitHub Action tests, builds and deploys the site to the hosting provider over FTPS.

Built with React, Chakra UI and Vite.

## Run it locally

Requires Node 24.

```bash
npm ci
npm start      # http://localhost:3000
npm test
npm run build  # output in build/
```

## How it works

- All texts live in `src/lib/multiLang.js`, one block per language. A test checks that no language is missing a text.
- `src/Hooks/useLang.js` holds the current language and sets the page's language and direction.
- Merging to `main` deploys. It needs the repository secrets `FTP_HOST`, `FTP_USER` and `FTP_PASSWORD`.

## History

Site designed and hand-coded in 2022. Deployment added in 2026. Tooling, security, accessibility and bug fixes, and tests added in 2027 with AI assistance.

## What I'd do differently today

- Give each language its own URL (`/en/about`), so search engines can index all three.
- Pre-render the pages, since the content is static, or consider server-side rendering (SSR) to support SEO.
- Use TypeScript, so a missing translation fails while editing.
- Write tests from the start.

## Content rights

The texts belong to Nave Klil Hahoresh. The photographs belong to [Mooli Goldberg](https://www.mooligoldberg.com/) unless stated otherwise. Please don't reuse them without permission.
