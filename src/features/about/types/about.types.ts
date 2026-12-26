export type Photograph = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};
export type Objective = {
  /** The number in the institute's published list. */
  numeral: string;
  /** A short editorial heading. The text below it is the official wording. */
  title: string;
  text: string;
};
export type ObjectiveChapter = {
  id: string;
  title: string;
  objectives: Objective[];
  photo?: Photograph;
};
export type RuleChapter = {
  id: string;
  title: string;
  /** Glossary chapters set short definitions side by side. */
  glossary?: boolean;
  /** Numbered within the chapter, as published. */
  clauses: Objective[];
  /** Published text that carries no number. */
  text?: string;
};
