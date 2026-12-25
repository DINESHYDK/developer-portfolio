/**
 * About section copy: one story in four steps.
 *
 * Numbers come from public/resume.pdf. Lines marked DRAFT are feelings
 * written for Dinesh, not by him. He will rewrite them in his own words.
 */
export interface AboutBlock {
  id: "story" | "work" | "experience" | "next";
  label: string;
  heading: string;
  /** Optional one-line context shown above the paragraphs (role, dates…) */
  meta?: string;
  paragraphs: string[];
  /** Describes the illustration for screen readers */
  imageAlt: string;
}

export const ABOUT_BLOCKS: AboutBlock[] = [
  {
    id: "story",
    label: "01",
    heading: "From Andhra to Dhanbad",
    paragraphs: [
      "I'm Dinesh, from Andhra Pradesh. I got AIR 3348 in JEE Advanced, and that took me to IIT (ISM) Dhanbad, a long way from home. I'm in my third year of Computer Science here.",
    ],
    imageAlt:
      "Illustration of a road running from a house, past a stack of school books and a JEE exam sheet, to the IIT (ISM) campus.",
  },
  {
    id: "work",
    label: "02",
    heading: "What keeps me going",
    paragraphs: [
      // DRAFT
      "I like the moment when something finally works. I can be stuck on a bug for hours, and the second it runs, I'm not tired anymore. I want to start the next thing.",
      // DRAFT (the two numbers are real)
      "Contest problems give me that feeling, and I've solved 2,200+ of them. Projects give me a different one, because other people get to use them. When 50+ people used StudySync in its first two weeks, I wanted to build more.",
    ],
    imageAlt:
      "Illustration of a laptop showing code next to a contest scoreboard where the last problem is accepted after two wrong answers, above a rising rating graph.",
  },
  {
    id: "experience",
    label: "03",
    heading: "The Accenture call",
    paragraphs: [
      // TODO(Dinesh): add how it happened (on campus or applied, rounds, hardest one)
      "Then I got selected as an Elite Engineer intern at Accenture.",
      // DRAFT
      "I was thrilled. Until then I'd only built things on my own or for competitions. This was a company trusting me with real work.",
    ],
    imageAlt:
      "Illustration of a desk with a selection email open on the monitor, a coffee mug, and an Accenture Elite Engineer intern badge.",
  },
  {
    id: "next",
    label: "04",
    heading: "Where I'm headed",
    paragraphs: [
      // DRAFT: second sentence
      "I do DSA every day and work on a dev project every week. Some weeks go better than others, but I keep at it.",
      "The dream is to be an SDE at Google. That's what all the practice is for.",
    ],
    imageAlt:
      "Illustration of a person climbing a mountain trail past markers for daily DSA and weekly projects, toward a flag labelled Google SDE.",
  },
];
