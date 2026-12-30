/**
 * Remembers on this device that someone signed in, so the header can say "My account"
 * without asking the backend on every page. The session itself is always checked.
 */
const key = "iisrr:signed-in";
const listeners = new Set<() => void>();
export function setHint(signedIn: boolean) {
  try {
    if (signedIn) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    // Storage may be blocked. The header then keeps saying "Sign in".
  }
  listeners.forEach((listener) => listener());
}
export function readHint() {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
export function subscribeHint(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
