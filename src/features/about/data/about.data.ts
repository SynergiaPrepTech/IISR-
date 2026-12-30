import type { ObjectiveChapter, Photograph } from "../types/about.types";

export const aimsPhoto: Photograph = {
  src: "/images/activities/3.webp",
  alt: "Young participants gather in the shade for an outdoor workshop",
  caption: "Education and social reform at Royal Chhow Academy, Purulia",
  width: 1120,
  height: 400,
};
/* The institute's published aims, in their official order, numbering and wording.
   Only spacing and doubled punctuation are tidied. Chapter and objective titles are
   editorial. Correct the wording only against the registered memorandum. */
export const objectiveChapters: ObjectiveChapter[] = [
  {
    id: "education-research",
    title: "Education and research",
    objectives: [
      {
        numeral: "i",
        title: "Quality education",
        text: "To undertake and promote quality education for the development of society in general and disadvantage groups in particular.",
      },
      {
        numeral: "ii",
        title: "Research into communities",
        text: "To study and conduct research work about the nature & natural resources, education, culture, socio-economic and health conditions of different communities & castes for effective implementation of development programs as well as integrated rural & urban development for sustainable development of the society at large.",
      },
      {
        numeral: "iii",
        title: "Sustainable development",
        text: "To take various projects, measures for sustainable development of the Nature and National resources; including Human resources.",
      },
    ],
  },
  {
    id: "awareness-learning",
    title: "Awareness and learning",
    photo: {
      src: "/images/workshops/028.webp",
      alt: "Students gather around display cases during a guided visit",
      caption: "Museum visit at the Asiatic Society, Kolkata",
      width: 771,
      height: 483,
    },
    objectives: [
      {
        numeral: "iv",
        title: "Public awareness",
        text: "To disseminate awareness about education, culture, environment, nutrition, health, sanitation, and eradicate superstitions etc. among the common people for all round & sustainable development of the community and the environment as a whole.",
      },
      {
        numeral: "v",
        title: "Institutions for learning",
        text: "To establish Educational Institutions for providing quality education and training to both common people, students and teachers, through formal, informal and/or non-formal modes; and these may also be conducted by regular and distance mode of education; and conducting Research works and extension services.",
      },
      {
        numeral: "vi",
        title: "Health, heritage and quality of life",
        text: "To promote and encourage advancement of health awareness, cultural heritage, sanitation and ensure promotion of quality life and eliminate social injustice, pollution, superstitions etc.",
      },
      {
        numeral: "vii",
        title: "Seminars and conferences",
        text: "To organize seminars, symposiums, workshops, national & international conferences etc. for the purposes as to be deemed fit with the aims & objectives of IISRR.",
      },
    ],
  },
  {
    id: "health-relief",
    title: "Health and relief",
    objectives: [
      {
        numeral: "viii",
        title: "Care for people in need",
        text: "To provide assistance with health care support, medicine, food and shelter to the aged, sick, helpless and indigent persons.",
      },
      {
        numeral: "ix",
        title: "Training and relief centres",
        text: "To organize centers for training in nursing, first-aid and to established charitable dispensary, relief camp etc.",
      },
    ],
  },
  {
    id: "affiliation",
    title: "Affiliation",
    objectives: [
      {
        numeral: "x",
        title: "Joining other institutions",
        text: "To have affiliation with any other institutions, organizations, associations that work for education, health, social development/reforms and other services.",
      },
      {
        numeral: "xi",
        title: "Affiliating other institutions",
        text: "To provide affiliation to other institutions, organizations, associations who are performing similar activities, related to promotion of education, culture, health, and/or social development/reforms and other services.",
      },
    ],
  },
  {
    id: "security-empowerment",
    title: "Security and empowerment",
    photo: {
      src: "/images/activities/5.webp",
      alt: "Students practise dance outdoors beneath the trees",
      caption: "Cultural workshop at Royal Chhow Academy, Purulia",
      width: 1120,
      height: 400,
    },
    objectives: [
      {
        numeral: "xii",
        title: "Security for disadvantaged people",
        text: "To do all such deeds, matters and things as may be deemed incidental / conductive to the foregoing objectives as well as to ensure educational, health, socio-economic security, peace and integrity of the disadvantaged populations (with medico legal literacy) and youth affairs.",
      },
      {
        numeral: "xiii",
        title: "Self-reliance for young people and women",
        text: "To take-up the issues of teen boys & girls, women and deprived communities, so that they can be enable to take up their own initiatives for their self-reliance and empowerment with necessary preventive, curative and rehabilitative measures to prevent pollution and health hazards.",
      },
    ],
  },
  {
    id: "partnership-governance",
    title: "Partnership and governance",
    objectives: [
      {
        numeral: "xiv",
        title: "Collaborative programmes",
        text: "To take collaborative Programmes/Projects with the Govt. Organizations, Educational Institutions, Autonomous Bodies, NGOs, etc. to fulfill the aims and objectives of the Society.",
      },
      {
        numeral: "xv",
        title: "Decisions of the society",
        text: "To take and implement other decisions as to be decided by the society time to time.",
      },
      {
        numeral: "xvi",
        title: "Income used only for these aims",
        text: "The income and properties of the society, whatsoever derived or obtained shall be applied solely towards the promotion of the aims and objectives of the society and no portion therefore shall be paid to or divided amongst any of its members by way of profits.",
      },
    ],
  },
];
