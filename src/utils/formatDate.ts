export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: value.length > 7 ? "numeric" : undefined,
    month: "long",
    year: "numeric",
  });
}
export function kolkataDate(now: Date) {
  return now.toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
}
