import type { Person } from "../types/think-tank.types";
/* Names and posts as published on the institute's editorial board page, December 2026. */
const advisory = "Advisory board";
const chief = "Editor-in-Chief";
const editors = "Editors";
export const thinkTankData: Person[] = [
  {
    id: "asit-kumar-das",
    name: "Prof. (Dr.) Asit Kumar Das",
    group: chief,
    positions: [
      "President-cum-Director (Honorary), Indian Institute of Social Reform & Research, Kolkata, India",
      "Former Dean (SW), University of Kalyani, India",
    ],
    photo: {
      src: "/images/members/asit-kumar-das.webp",
      alt: "Prof. (Dr.) Asit Kumar Das",
    },
    links: [{ label: "Personal website", url: "https://drasitkumardas.wordpress.com/" }],
  },
  {
    id: "asoke-motayed",
    name: "Mr. Asoke Motayed",
    group: advisory,
    positions: [
      "Eminent Environmental Engineer-Scientist",
      "International Industrial Advisor",
      "CEO of NexGen Systems Corporation, USA",
    ],
  },
  {
    id: "robin-groves",
    name: "Prof. (Dr.) Robin Groves",
    group: advisory,
    positions: [
      "Former President, International Council of Association for Science Education (ICASE)",
      "Professor, in a University in Australia",
    ],
  },
  {
    id: "s-n-pathan",
    name: "Prof. (Dr.) S.N. Pathan",
    group: advisory,
    positions: ["Former Vice-Chancellor, Nagpur University"],
  },
  {
    id: "dilip-kumar-mohanta",
    name: "Prof. (Dr.) Dilip Kumar Mohanta",
    group: advisory,
    positions: [
      "Former Vice-Chancellor, Kalyani University, India",
      "Professor, Calcutta University",
    ],
  },
  {
    id: "soroshi-mohan-dan",
    name: "Prof. (Dr.) Soroshi Mohan Dan",
    group: advisory,
    positions: [
      "Vice-Chancellor, Dakshin Bharat Hindi Prachar Sabha, TN",
      "Former Vice-Chancellor, Bardwan University, Bardwan",
    ],
  },
  {
    id: "pranab-kumar-chakraborty",
    name: "Prof. (Dr.) Pranab Kumar Chakraborty",
    group: advisory,
    positions: ["Former Dean, University of Calcutta, Kolkata, India"],
  },
  {
    id: "sampson-david",
    name: "Dr. Sampson David",
    group: advisory,
    positions: [
      "Ex-Jt. Secretary, Association of Indian Universities, AIU House, New Delhi",
    ],
  },
  {
    id: "amal-kumar-chatterjee",
    name: "Dr. Amal Kumar Chatterjee",
    group: advisory,
    positions: ["Former Professor, David Hare Teachers’ Training College, Kolkata"],
  },
  {
    id: "sudin-chattopadhyay",
    name: "Prof. Sudin Chattopadhyay",
    group: advisory,
    positions: [
      "Former President, WB Council of HS Education",
      "Former Controller of Exam, Calcutta University",
    ],
  },
  {
    id: "ujjwal-basu",
    name: "Prof. Ujjwal Basu",
    group: advisory,
    positions: [
      "Ex-President, WB Board of Secondary Education",
      "Former Registrar, Calcutta University",
    ],
  },
  {
    id: "sudhakar-c-agarkar",
    name: "Prof. (Dr.) Sudhakar C. Agarkar",
    group: editors,
    positions: [
      "Professor and Dean, VPM’s Academy of International Education and Research, Thane",
      "Former Professor, TIFR, Mumbai",
    ],
    links: [{ label: "Academy website", url: "http://www.vpmthane.org/aier" }],
  },
  {
    id: "jack-halbrook",
    name: "Prof. (Dr.) Jack Halbrook",
    group: editors,
    positions: [
      "Professor, Centre for Science Education, University of Tartu, Vanemuise, Tartu, Estonia, UK",
      "Former President, ICASE",
    ],
    links: [
      { label: "Curriculum vitae", url: "https://www.etis.ee/CV/Jack_Holbrook/eng" },
    ],
  },
  {
    id: "gouranga-saha",
    name: "Prof. (Dr.) Gouranga Saha",
    group: editors,
    positions: [
      "Professor of Science & Technology Education, Lincoln University of Missouri, Jefferson City, USA",
    ],
  },
  {
    id: "sibsankar-jana",
    name: "Dr. Sibsankar Jana",
    group: editors,
    positions: ["Assistant Professor, University of Kalyani"],
    links: [{ label: "Personal website", url: "https://sibsankarjana.wordpress.com/" }],
  },
  {
    id: "t-v-gopal",
    name: "Prof. (Dr.) T. V. Gopal",
    group: editors,
    positions: [
      "Professor, Dept. of CSE, Anna University, Chennai",
      "Coordinator, Centre for Applied Research in Indic Technology [CARIT]",
    ],
    links: [
      { label: "Vidwan profile", url: "https://vidwan.inflibnet.ac.in/profile/57545" },
    ],
  },
  {
    id: "nripen-bhaumik",
    name: "Prof. (Dr.) Nripen Bhaumik",
    group: editors,
    positions: [
      "Ex-Professor & Head, Department of Neurology, KPC Medical College & Hospital, Kolkata",
      "Neuro Surgeon & Professor, Govt. Hospital",
    ],
  },
  {
    id: "m-a-sikandar",
    name: "Prof. (Dr.) M. A. Sikandar",
    group: editors,
    positions: [
      "Associate Professor, Dept. of Commerce & Management, Maulana Azad National Urdu University, Hyderabad",
      "Ex-Director, National Book Trust, New Delhi",
    ],
    links: [
      {
        label: "ResearchGate profile",
        url: "https://www.researchgate.net/profile/Sikandar_Ma",
      },
    ],
  },
  {
    id: "sucheta-pryabadini",
    name: "Dr. Sucheta Pryabadini",
    group: editors,
    positions: [
      "Director, Students Counselling, Kalinga Institute of Industrial Technology, Deemed to be University, Bhubaneswar, Odessa",
    ],
    links: [
      {
        label: "ResearchGate profile",
        url: "https://www.researchgate.net/profile/Sucheta_Priyabadini",
      },
    ],
  },
  {
    id: "madan-mohan-chel",
    name: "Prof. (Dr.) Madan Mohan Chel",
    group: editors,
    positions: [
      "Former Principal, Sammilani Mahavidyalaya, Kolkata",
      "Professor, Dept. of Education, Seacom Skills University",
    ],
    links: [
      {
        label: "Google Scholar profile",
        url: "https://scholar.google.com/citations?user=O1IjMYkAAAAJ&hl=en",
      },
    ],
  },
  {
    id: "tapas-kumar-chatterjee",
    name: "Prof. (Dr.) Tapas Kumar Chatterjee",
    group: editors,
    positions: ["Former Registrar of the University of North Bengal"],
  },
  {
    id: "abhijit-pal",
    name: "Prof. (Dr.) Abhijit Pal",
    group: editors,
    positions: ["Professor, West Bengal State University"],
    links: [
      {
        label: "Google Scholar profile",
        url: "https://scholar.google.com/citations?user=CZzKZl0AAAAJ&hl=en",
      },
    ],
  },
  {
    id: "subir-kumar-das",
    name: "Prof. (Dr.) Subir Kumar Das",
    group: editors,
    positions: [
      "Professor, College of Medicine and JNM Hospital, WB University of Health Sciences, Kolkata, India",
    ],
    links: [
      {
        label: "College website",
        url: "https://wbuhs.ac.in/college-of-medicine-and-jnm-hospital/",
      },
    ],
  },
  {
    id: "anira-phiphon-lepcha",
    name: "Dr. Anira Phiphon Lepcha",
    group: editors,
    positions: ["Assistant Professor, Sikkim Central University"],
    links: [{ label: "University website", url: "https://cus.ac.in" }],
  },
];
