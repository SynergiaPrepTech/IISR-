import localFont from "next/font/local";
export const sans = localFont({
  src: "../../public/fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--dm",
});
export const serif = localFont({
  src: [
    {
      path: "../../public/fonts/source-serif-4-latin-wght-normal.woff2",
      weight: "200 900",
    },
    {
      path: "../../public/fonts/source-serif-4-latin-wght-italic.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--source",
  adjustFontFallback: "Times New Roman",
});
/** Old English face, used only for the institute's name. */
export const oldEnglish = localFont({
  src: "../../public/fonts/manufacturing-consent-latin-400-normal.woff2",
  weight: "400",
  variable: "--old-english",
  adjustFontFallback: "Times New Roman",
});
