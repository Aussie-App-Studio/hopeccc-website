// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Supports both root domain (www.hopeccc.org.au) and GitHub Pages subpath deployments.
// Set SITE_URL and BASE_PATH in CI (e.g., GitHub Actions) when deploying to GitHub Pages.
const site = process.env.SITE_URL || 'https://www.hopeccc.org.au';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
