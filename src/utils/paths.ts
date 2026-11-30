/**
 * Prefix an internal path with Astro's configured `BASE_URL` so links and
 * public assets work both at root (`/`) and under a GitHub Pages subpath (`/repo/`).
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}
