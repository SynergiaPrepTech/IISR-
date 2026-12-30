/** Read in the browser, so the variable is named in full for Next.js to fill in. */
export const accountApiUrl = (process.env.NEXT_PUBLIC_ACCOUNT_API_URL ?? "").replace(
  /\/+$/,
  "",
);
