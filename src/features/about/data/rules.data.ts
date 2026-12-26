import type { RuleChapter } from "../types/about.types";

/* The institute's published summary of its rules, in the official order, numbering and
   wording. Only spacing, capitals and doubled punctuation are tidied. The titles in the
   Membership chapter are editorial. Correct the wording only against the registered rules. */
export const rulesNote =
  "Unless the context otherwise requires words and expressions contained in these Regulations shall bear the same meaning as in the W.B. Societies Registration Act, 1961 or any Statutory modification therefore. For details see Rules & Regulations of the Society.";
export const ruleChapters: RuleChapter[] = [
  {
    id: "definitions",
    title: "Definitions",
    glossary: true,
    clauses: [
      {
        numeral: "i",
        title: "Society",
        text: "means “Indian Institute of Social Reform & Research” (IISRR)",
      },
      {
        numeral: "ii",
        title: "IISRR",
        text: "is the abbreviation of “Indian Institute of Social Reform & Research”",
      },
      {
        numeral: "iii",
        title: "Governing Body or GB",
        text: "means the Governing Body of IISRR",
      },
      {
        numeral: "iv",
        title: "Members",
        text: "means all categories of Members of this Society",
      },
      {
        numeral: "v",
        title: "Office Bearers",
        text: "means Office Bearers of the GB of IISRR",
      },
      {
        numeral: "vi",
        title: "AGM",
        text: "means the Annual General Meeting of the Society, IISRR",
      },
      {
        numeral: "vii",
        title: "BC",
        text: "means the Biennial Conference of the Society, IISRR",
      },
      {
        numeral: "viii",
        title: "President",
        text: "means the President of the Society, IISRR",
      },
    ],
  },
  {
    id: "membership",
    title: "Membership",
    clauses: [
      {
        numeral: "i",
        title: "First members",
        text: "The Signatories to the Memorandum of Society and the Office Bearers of the Governing Body of the Society shall be first members of the Society (IISRR).",
      },
      {
        numeral: "ii",
        title: "Admission of members",
        text: "The Governing Body may admit membership of the Society to any person by any caste, creed and sex, who has attained the Memorandum and Rules & Regulations of the Society and in the opinion of the Governing Body he/she will be interested in advancement of the objectives of the society. The Governing Body has the absolute power to admit or refuse to admit any person as a member of the Society, without assigning any reason therefore. However, for admission of any member consent of the President and one of the other founder members and any other two members is needed.",
      },
      {
        numeral: "iii",
        title: "Legal heirs of founders",
        text: "In case of demise of the founder President/General Secretary/or Treasurer, one of their legal heirs will be admitted as the member of the Society.",
      },
    ],
  },
  {
    id: "types-of-membership",
    title: "Types of membership",
    clauses: [
      {
        numeral: "i",
        title: "Founder & Life Members",
        text: "Members those who have formed this Society, IISRR and signed this Memorandum in its first meeting, are the Founder & Life Member of the Society.",
      },
      {
        numeral: "ii",
        title: "Ordinary Members",
        text: "Any person(s), whose connection with the Society is deemed to be useful, may apply for the membership of the society in the prescribed Membership From and recommendation of at least three members of the Society, in the manner as prescribed in Clause-3.1(ii) of the Memorandum of IISRR, after notification of Membership by the Governing Body of the Society, for the said purpose. Such members shall have voting power and shall be eligible to be member(s) of the Governing Body.",
      },
      {
        numeral: "iii",
        title: "Honorary Members",
        text: "Any person(s), whose connection with the Society is deemed to be useful, may be co-opted/elected as honorary member, with the consent of such persons. However, such members shall have no voting power and shall not be eligible to be member(s) of the Governing Body.",
      },
      {
        numeral: "iv",
        title: "Institutional or Corporate Member",
        text: "Any institute or organization or company may apply for the membership, but decision of Governing Body & its members regarding acceptance and rejection is final. Institution or Corporate Members shall have all the right and privileges as the Ordinary Members.",
      },
    ],
  },
  {
    id: "cessation-of-membership",
    title: "Cessation of membership",
    clauses: [],
    text: "Membership shall be ceased for any of the reasons as mentioned in the Rules & Regulations of the IISRR.",
  },
];
