import type { SubjectGroup } from "../types/journal.types";

export const issn = { online: "2394-885X", print: "2394-6873" };
/* The journal's published subject coverage, in the official order and wording. Only
   spacing is tidied. Correct the wording only with the editor. */
export const subjectGroups: SubjectGroup[] = [
  {
    id: "sciences-education-health",
    title: "Sciences, Education & Health Sciences",
    subjects: [
      "Bio-Sciences",
      "Medical Sciences & Clinical Research",
      "Bio-Technology",
      "Chemistry",
      "Education",
      "Environmental Sciences & Management",
      "Fishery & Animal Sciences",
      "Geography",
      "Home Sciences",
      "Mathematics",
      "Pharmaceutical Science",
      "Physics",
      "Psychology & Behavioral Science",
      "Statistics",
    ],
  },
  {
    id: "engineering-technology",
    title: "Engineering & Technology",
    subjects: [
      "Architecture & Conservation Engineering",
      "Civil / Chemical / Bio-Chemical Engineering",
      "Computer Engineering & Applications",
      "Electrical Engineering",
      "Electronics",
      "Information Technology",
      "E-Governance",
    ],
  },
  {
    id: "social-sciences",
    title: "Social Sciences",
    subjects: [
      "Research and Innovations in Ancient and Modern Languages & Linguistics",
      "Ethnical & Value Education",
      "History",
      "Human Resource Development",
      "Library & Information Sciences",
      "Philosophy",
      "Political Sciences",
      "Sociology & Rural Development",
    ],
  },
  {
    id: "finance-law-management",
    title: "Finance, Law & Management Sciences",
    subjects: [
      "Accounting & Management",
      "Economics",
      "Finance",
      "Marketing-Sales-Business & HR Management",
      "Laws, Patent & Rights",
      "Human Resource Managements",
      "Business / Organization Management",
      "Educational Management",
    ],
  },
  {
    id: "art-culture",
    title: "Art, Culture, Fine Arts & Visual Arts",
    subjects: [
      "Art & Cultural Heritage",
      "Dance",
      "Music & Songs",
      "Designing & Fashion Studies",
    ],
  },
];
