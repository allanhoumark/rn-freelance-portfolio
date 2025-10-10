export function trackPageview(path: string) {
  // no-op for now; could integrate with Plausible or Cloudflare Web Analytics
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[analytics] pageview', path);
  }
}
