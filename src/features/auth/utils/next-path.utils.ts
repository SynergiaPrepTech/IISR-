/** Where to go after signing in. Only paths on this site are followed. */
export function nextPath(value: string | null, fallback = "/account") {
  if (!value?.startsWith("/")) return fallback;
  try {
    const base = "https://site.invalid";
    const url = new URL(value, base);
    return url.origin === base ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}
export const withNext = (path: string, next: string | null) =>
  next ? `${path}?next=${encodeURIComponent(nextPath(next))}` : path;
