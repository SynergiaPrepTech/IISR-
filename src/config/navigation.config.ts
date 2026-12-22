import { links, official, site } from "./site.config";
export type Item = [string, string];
export const quick: Item[] = [
  ["Current Journal", "#journal"],
  ["Author Guidelines", links.guide],
  ["Research Publications", "#research"],
  ["Conferences", "#events"],
];
export const navigation: [string, string | Item[]][] = [
  ["Home", "#top"],
  [
    "About",
    [
      ["The institute", "#about"],
      ["Aims & objectives", links.aims],
      ["Governing body", official("governing-body")],
      ["Institute membership", official("rules-regulafions")],
    ],
  ],
  [
    "Research",
    [
      ["Latest publications", "#research"],
      ["Academic integrity", official("research")],
    ],
  ],
  [
    "Journal",
    [
      quick[0],
      quick[1],
      ["Previous issues", links.archive],
      ["Editorial board", official("journal/editorial-board")],
    ],
  ],
  [
    "Conferences",
    [
      ["Events", "#events"],
      ["World Conference", links.meetings],
      ["Announcements", links.notices],
    ],
  ],
  [
    "Training",
    [
      ["Workshops", links.training],
      ["Webinars", official("webinar")],
    ],
  ],
  ["Activities", "#activities"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];
export const footer: [string, Item[]][] = [
  [
    "Institute",
    [
      ["About IISRR", "#about"],
      ["Community activities", "#activities"],
      ["Photo gallery", links.gallery],
      ["Conferences", links.meetings],
      ["Training", links.training],
    ],
  ],
  [
    "Research",
    [
      quick[2],
      quick[0],
      ["Issue archive", links.archive],
      ["Journal membership (PDF)", links.membership],
    ],
  ],
  [
    "For authors",
    [
      quick[1],
      ["Manuscript enquiries", "mailto:" + site.email + "?subject=Manuscript%20enquiry"],
      ["Subject coverage", official("journal/subject-coverage")],
      ["Copyright form (PDF)", links.copyright],
    ],
  ],
];
