import { workshop } from "@/features/conferences/data/workshop";
import { links, official, uploads } from "@/config/site.config";
import type { Home } from "../types/home.types";
const current = {
  volume: "12",
  issue: "I",
  date: "2026-06",
  url: official("iisrr-ijr-vol-12-issue-i-june-2026"),
};
const talk = {
  src: "/images/workshops/017.jpg",
  alt: "A student addresses a packed hall at the Asiatic Society",
  caption: "Students’ Incubation Workshop, Kolkata",
};
const warren = {
  src: "/images/activities/1.webp",
  alt: "Dr. Robin Warren seated between a fellow delegate and Dr. Asit Kr. Das in a conference hall",
  caption:
    "Nobel laureate Dr. Robin Warren (middle) and Dr. Asit Kr. Das, Director, IISRR, at the World Conference on Science & Technology Education, Perth, Australia, 12 July 2007",
};
const doherty = {
  src: "/images/activities/2.webp",
  alt: "Professor Peter Doherty, right, standing beside Dr. Asit Kr. Das",
  caption: "Nobel laureate Prof. Peter Doherty with Dr. Asit Kr. Das, Director, IISRR",
};
const delegates = {
  src: "/images/activities/6.webp",
  alt: "Scientists from several countries seated around a dinner table with Dr. Asit Kr. Das",
  caption:
    "Scientists from different countries with Dr. Asit Kr. Das, Director, IISRR, at the Town Hall, Perth, Australia, during the World Conference on Science & Technology Education, 11 July 2007",
};
const dance = {
  src: "/images/activities/5.webp",
  alt: "Students practise dance outdoors beneath the trees",
  caption: "Cultural workshop at Royal Chhow Academy, Purulia",
};
const museum = {
  src: "/images/workshops/028.jpg",
  alt: "Students gather around display cases during a guided visit",
  caption: "Museum visit at the Asiatic Society, Kolkata",
};
const lesson = {
  src: "/images/activities/3.webp",
  alt: "Young participants gather in the shade for an outdoor workshop",
  caption: "Education and social reform at Royal Chhow Academy, Purulia",
};
const survey = {
  src: "/images/activities/4.webp",
  alt: "Workers recover recyclable materials at the Kadapara dumping ground",
  caption: "Field research on waste recovery in Kadapara, Kolkata",
};
const hall = {
  src: "/images/workshops/007.jpg",
  alt: "The workshop audience in the wood-panelled hall",
  caption: "Vidyasagar Hall, the Asiatic Society, Kolkata",
};
export const homeData: Home = {
  slides: [
    {
      ...warren,
      objectPosition: "50% 30%",
      mobileObjectPosition: "66% 30%",
      mobileWide: true,
      story: {
        title: "Nobel laureate Dr. Robin Warren",
        description: "With Dr. Asit Kr. Das, Director, IISRR · Perth, Australia, 2007",
        cta: { label: "Explore Research", href: "#research" },
      },
    },
    {
      ...doherty,
      objectPosition: "50% 0%",
      mobileObjectPosition: "55% 0%",
      story: {
        title: "Nobel laureate Prof. Peter Doherty",
        description: "With Dr. Asit Kr. Das, Director, IISRR",
        cta: { label: "About IISRR", href: "#about" },
      },
    },
    {
      ...lesson,
      objectPosition: "50% 60%",
      mobileObjectPosition: "30% 60%",
      story: {
        title: "Empowering Communities Through Education",
        description: "Student workshop, Royal Chhow Academy, Purulia",
        cta: { label: "Explore Activities", href: "#activities" },
      },
    },
    {
      ...survey,
      objectPosition: "50% 40%",
      mobileObjectPosition: "24% 40%",
      story: {
        title: "Understanding Society Through Field Research",
        description: "Kadapara dumping ground, Kolkata",
        cta: { label: "Discover Research", href: "#research" },
      },
    },
    {
      ...dance,
      objectPosition: "50% 30%",
      mobileObjectPosition: "38% 30%",
      story: {
        title: "Preserving Culture, Creating Opportunities",
        description: "Cultural workshop, Royal Chhow Academy, Purulia",
        cta: { label: "View Programmes", href: links.training },
      },
    },
    {
      ...delegates,
      objectPosition: "50% 30%",
      mobileObjectPosition: "72% 30%",
      story: {
        title: "Building International Research Connections",
        description:
          "Scientists from different countries with Dr. Asit Kr. Das · Perth, Australia, 2007",
        cta: { label: "Explore Conferences", href: "#events" },
      },
    },
  ],
  about: hall,
  activities: [dance, lesson, survey],
  gallery: [
    warren,
    talk,
    {
      src: workshop.src,
      alt: "Participants at the opening ceremony",
      caption: "Workshop opening, Kolkata",
    },
    museum,
    delegates,
    {
      src: "/images/gallery/harbour.jpg",
      alt: "Fishing boats and workers on the shore",
      caption: "Survey of fishing communities, Rameswaram",
    },
    {
      src: "/images/workshops/030.jpg",
      alt: "Students examine documents around a library table",
      caption: "Library visit, Kolkata",
    },
    doherty,
  ],
  journal: {
    ...current,
    name: "IISRR International Journal of Research",
    description:
      "A peer-reviewed, multidisciplinary journal publishing research papers, case studies and reviews in print and online.",
    online: "2394-885X",
    print: "2394-6873",
    archive: links.archive,
    guide: links.guide,
    cover: {
      src: "/images/journal/june-2025.webp",
      alt: "IISRR International Journal of Research, volume 11, issue I",
      caption: "From the archive · Vol. 11, June 2025",
    },
  },
  articles: [
    {
      ...current,
      title: "Ancient Roots of Binary Number System",
      authors: ["S. C. Agarkar"],
      discipline: "History of mathematics",
    },
    {
      ...current,
      title: "Digital Untouchability: Caste Bias",
      authors: ["Bhagwat Mani", "Tripathi"],
      discipline: "Social sciences",
    },
    {
      ...current,
      title: "Conversational Library Search Using RAG",
      authors: ["Jhantu Mazumder", "Tirtharaj Dasgupta", "Parthasarathi Mukhopadhyay"],
      discipline: "Library science",
    },
    {
      ...current,
      title: "Importance of NEP 2020 in Global Education",
      authors: ["Keka Ghatak"],
      discipline: "Education",
    },
  ],
  announcements: [
    {
      date: current.date,
      title: "IISRR International Journal of Research, Vol. 12, Issue I",
      url: current.url,
    },
    {
      date: "2025-12",
      title: "IISRR International Journal of Research, Vol. 11, Issue III",
      url: official("iisrr-ijr-vol-11-issue-iii-december-2025"),
    },
    {
      date: "2025-06-30",
      title: "Report on the Students’ Incubation Workshop at the Asiatic Society (PDF)",
      url:
        uploads +
        "2025/06/A-3.-Report-on-Students-Incubation-Workshop-at-Asiaitc-Society.pdf",
    },
  ],
  events: [
    {
      title: workshop.title,
      start: workshop.start,
      end: workshop.start,
      location: "The Asiatic Society, Kolkata",
      category: "Workshop",
      registration: "Closed",
      url: links.notices,
    },
    {
      title: "IISRR World Conference on AI Integration in Academia",
      start: "2024-12-05",
      end: "2024-12-07",
      location: "Jadavpur University, Kolkata",
      category: "Conference",
      registration: "Closed",
      url: links.meetings,
    },
    {
      title: "Application of Innovative Strategies in the Teaching–Learning Process",
      start: "2023-02-18",
      end: "2023-02-18",
      location: "Online",
      category: "International webinar",
      registration: "Closed",
      url: links.training,
    },
  ],
};
