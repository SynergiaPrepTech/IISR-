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
  slides: [talk, dance, museum],
  about: hall,
  activities: [dance, lesson, survey],
  gallery: [
    {
      src: workshop.src,
      alt: "Participants at the opening ceremony",
      caption: "Workshop opening, Kolkata",
    },
    museum,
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
