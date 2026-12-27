import type { Person } from "@/features/think-tank/types/think-tank.types";
/* Names, designations and occupations as published on the institute's governing body
   page, December 2026. Links are those published on its editorial board page. */
const officers = "Leadership";
const members = "Members";
export const governingBodyData: Person[] = [
  {
    id: "asit-kumar-das",
    name: "Prof. (Dr.) Asit Kumar Das",
    group: officers,
    role: "President-cum-Director",
    positions: [
      "Former Dean (SW), University of Kalyani",
      "Educationist, Academic Planner & Administrator",
    ],
    photo: {
      src: "/images/members/asit-kumar-das.webp",
      alt: "Prof. (Dr.) Asit Kumar Das",
    },
    links: [{ label: "Personal website", url: "https://drasitkumardas.wordpress.com/" }],
  },
  {
    id: "debasish-pal",
    name: "Sri Debasish Pal",
    group: officers,
    role: "Vice-President",
    positions: ["Cost Accountant, Academics & Financial Administrator"],
  },
  {
    id: "amitava-das",
    name: "Sri Amitava Das",
    group: officers,
    role: "General Secretary",
    positions: ["Former Scientist, Zoological Survey of India"],
  },
  {
    id: "asok-kumar-das",
    name: "Sri Asok Kumar Das",
    group: officers,
    role: "Assistant Secretary",
    positions: ["Teacher"],
  },
  {
    id: "paramita-chakraborty",
    name: "Mrs Paramita Chakraborty",
    group: officers,
    role: "Treasurer",
    positions: ["Software Professional"],
  },
  {
    id: "sibsankar-jana",
    name: "Dr. Sibsankar Jana",
    group: members,
    role: "Member",
    positions: ["Assistant Professor"],
    links: [{ label: "Personal website", url: "https://sibsankarjana.wordpress.com/" }],
  },
  {
    id: "madan-mohan-chel",
    name: "Prof. (Dr.) Madan Mohan Chel",
    group: members,
    role: "Member",
    positions: ["Former Principal", "Academician"],
    links: [
      {
        label: "Google Scholar profile",
        url: "https://scholar.google.com/citations?user=O1IjMYkAAAAJ&hl=en",
      },
    ],
  },
];
