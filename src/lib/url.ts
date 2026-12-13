/**
 * Makes a site-relative path that respects the configured `base`.
 * The site can be served from the domain root or from a GitHub Pages
 * project path, so each internal link goes through this function.
 */
export function href(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Makes an absolute URL for metadata that needs one, such as the share image. */
export function absolute(path: string, site: URL | undefined): string {
  return new URL(href(path), site ?? 'https://poob.sh').toString();
}
