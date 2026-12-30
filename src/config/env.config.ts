import { z } from "zod";
const address = z.url({ protocol: /^https?$/ });
const trim = (value: string) => value.replace(/\/+$/, "");
/** One switch and one base URL serve every feature. */
export function apiEnvironment(setting = process.env.HOME_DATA_SOURCE) {
  const source = z
    .enum(["api", "mock"])
    .default("mock")
    .parse(setting || undefined);
  return {
    source,
    base: source === "api" ? trim(address.parse(process.env.API_BASE_URL)) : "",
  };
}
/** The governing body and editorial board can use the backend before the other pages do. */
export const membersEnvironment = () =>
  apiEnvironment(process.env.MEMBERS_DATA_SOURCE || process.env.HOME_DATA_SOURCE);
/** The gallery can use the backend before the other pages do. */
export const galleryEnvironment = () =>
  apiEnvironment(process.env.GALLERY_DATA_SOURCE || process.env.HOME_DATA_SOURCE);
/** The homepage slides come from the homepage data unless this switch is set. */
export const heroEnvironment = () => apiEnvironment(process.env.HERO_DATA_SOURCE ?? "");
/** The contact form can use the backend before the other pages do. */
export const contactEnvironment = () =>
  apiEnvironment(process.env.CONTACT_DATA_SOURCE || process.env.HOME_DATA_SOURCE);
/** The backend for accounts and courses, or null when it is not connected. */
export function accountBase() {
  const value = process.env.NEXT_PUBLIC_ACCOUNT_API_URL;
  return value ? trim(address.parse(value)) : null;
}
/** Where the backend serves photographs, or null when no backend is configured. */
export function mediaBase() {
  if (process.env.MEDIA_BASE_URL) return trim(address.parse(process.env.MEDIA_BASE_URL));
  if (process.env.API_BASE_URL)
    return new URL(address.parse(process.env.API_BASE_URL)).origin;
  return null;
}
