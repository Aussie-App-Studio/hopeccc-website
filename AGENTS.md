# AGENTS.md — Hope Christian Community Church (HOPECCC) Website

This file provides guidance for AI coding agents working on the rebuilt website for **Hope Christian Community Church (HOPECCC)**.

## Project Overview

- **Goal:** Rebuild and modernize the church's website (currently at `https://www.hopeccc.org.au/`) to be welcoming, mobile-friendly, fast, accessible, and easy for non-technical church volunteers/staff to maintain.
- **Organization:** Hope Christian Community Church (HOPECCC), a member of the *Christian Reformed Churches of Australia*.
- **Location:** 74 Marsden Road, St Marys NSW 2760, Australia
- **Phone:** (02) 9623 3151
- **Sunday Services:**
  - **Every Sunday:** 9:30 AM (includes Sunday School for ages 5–12 and morning tea/fellowship afterwards)
  - **Special Services:** Good Friday and Christmas Day at 9:30 AM
- **YouTube Channel:** `@hopecccstmarys`
- **Spotify Podcast:** `https://open.spotify.com/show/1qWiRxpToqvq1dlaLibHgA`

> **Note:** Always verify church details, ministry descriptions, leadership info, and event dates against the current website (`https://www.hopeccc.org.au/`) or user-provided content. Never invent church facts, names, or schedules—use clear `TODO` placeholders where information is missing.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static site generation)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Content Management:** Astro Content Collections (Markdown/MDX + structured YAML/JSON data files) so non-technical volunteers can edit content easily (and to allow adding a lightweight Git-based CMS like Pages CMS or Decap CMS later).
- **Hosting & Deployment:**
  - **Staging / Testing:** GitHub Pages (ensure internal links and assets respect Astro's `base` path when deployed to a repository subpath).
  - **Production:** Cloudflare Pages, Netlify, or Vercel (targeting `www.hopeccc.org.au`).

## Top Priorities

1. **Modern, Welcoming Design & Mobile Responsiveness:** Clean, warm, mobile-first layout that feels approachable to first-time visitors and church members alike.
2. **Clear Visitor Information:** Make service times, location/directions, parking/access, Sunday School, and "What to Expect" immediately obvious from the homepage and a dedicated **New Here / Plan a Visit** page.
3. **Sermons & YouTube Integration:** Showcase recent sermons and link cleanly to `@hopecccstmarys` with lightweight embeds (avoid heavy scripts that slow down page loads).
4. **Easy Content Updates:** Separate content from layout. Store editable text, service times, contact info, ministries, and sermons in `src/content/` or `src/data/` rather than hardcoding them deep inside components.

## Branding, Features & Assets

- **Visual Direction:** Warm, modern, and inviting. Keep HOPECCC's existing logo, while refreshing the color palette and typography for a clean, contemporary look.
- **No Forms (Keep It Simple):** Do not build or integrate backend/third-party forms. Provide clear phone, email, and external links for getting in touch.
- **Key Pages to Include:**
  - **New Here / Plan a Visit** (informational—what to expect, service times, location, Sunday School, morning tea)
  - **Giving** (online giving / bank details info page, verified against existing church info)
  - **Sermons**, **Ministries**, **About / Beliefs**, and **Contact**
- **Photos & Media:** Reuse the current site's logo and photos where available. Where new photography is needed, use clean, clearly labeled placeholders (marked with `TODO`) so church volunteers know what to replace later.

## Planned Project Structure

```text
/
├── public/              # Static assets (favicon, robots.txt, etc.)
├── src/
│   ├── assets/          # Optimized images processed by Astro
│   ├── components/      # Reusable UI components (Header, Footer, Hero, Cards, etc.)
│   ├── content/         # Astro Content Collections (sermons, ministries, pages)
│   ├── data/            # Site-wide config (church info, nav links, service times)
│   ├── layouts/         # Page layouts (BaseLayout, PageLayout)
│   └── pages/           # File-based routes
├── astro.config.mjs     # Astro configuration (site, base, integrations)
├── package.json
└── AGENTS.md
```

## Development Commands

Once the Astro project is initialized, use these standard commands:

- `npm install` — Install dependencies
- `npm run dev` — Start the local development server
- `npm run build` — Build the production static site to `dist/`
- `npm run preview` — Preview the production build locally

## Guidelines for Agents

- **Accessibility & SEO:** Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`, proper heading hierarchy), descriptive `alt` text on images, sufficient color contrast (WCAG AA), and clear `<title>` / meta descriptions tailored for local search (St Marys, NSW).
- **Performance:** Prefer static Astro components over client-side JavaScript. Only ship JS when interactivity actually requires it (e.g., mobile menu toggle). Optimize images with Astro's `<Image />` component.
- **Base-Path Safety:** Because the site will initially be tested on GitHub Pages, construct internal links and static asset paths in a way that works both under a subpath (e.g. `/repo-name/`) and at the root domain (`/`).
- **Simplicity & Maintainability:** Keep components small, readable, and well-named. Avoid unnecessary dependencies or over-engineering.
- **Verification:** Run `npm run build` after making changes to confirm there are no TypeScript, Astro, or Tailwind build errors.
