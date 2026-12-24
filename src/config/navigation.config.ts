import { home, links, official, site } from "./site.config";
export type Item = [string, string];
export const quick: Item[] = [
  ["Current Journal", "/#journal"],
  ["Author Guidelines", links.guide],
  ["Research Publications", "/#research"],
  ["Conferences", "/#events"],
];
export const navigation: [string, string | Item[]][] = [
  ["Home", home],
  [
    "About",
    [
      ["The institute", "/#about"],
      ["Aims & objectives", links.aims],
      ["Governing body", official("governing-body")],
      ["Rules & regulations", official("rules-regulafions")],
    ],
  ],
  [
    "Research",
    [
      ["Think Tank", official("/think-tank")],
      ["Latest publications", "/#research"],
      ["Plagiarism & academic integrity", official("research")],
      ["Subject coverage", official("journal/subject-coverage")],
    ],
  ],
  [
    "Journal",
    [
      quick[0],
      quick[1],
      ["Previous issues", links.archive],
      ["Editorial board", official("journal/editorial-board")],
      ["About the journal", links.journal],
      ["Membership & subscription", official("journal/membership-subscription")],
      ["Subscribers", official("journal/subscription")],
      ["Advertisement & sponsorship", official("advertisement")],
      ["Archive", official("archive")],
    ],
  ],
  [
    "Conferences",
    [
      ["Events", "/#events"],
      ["World Conference", links.meetings],
      ["Upcoming", official("upcoming")],
      ["Announcements", links.notices],
      ["Important dates", official("important-dates")],
      ["Themes & sub-themes", official("theme-sub-themes")],
      ["Registration fees", official("registration-fees")],
      ["Online registration", official("online-registration")],
      ["Previous programmes", official("previous")],
      ["Conference proceedings", official("conference-proceedings")],
    ],
  ],
  [
    "Training",
    [
      ["Courses", "/"],
      ["Workshops", links.training],
      ["Webinars", official("webinar")],
    ],
  ],
  ["Activities", "/#activities"],
  ["Gallery", "/#gallery"],
  ["Contact", "/contact"],
];
export const footer: [string, Item[]][] = [
  [
    "Institute",
    [
      ["About IISRR", "/#about"],
      ["Community activities", "/#activities"],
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
