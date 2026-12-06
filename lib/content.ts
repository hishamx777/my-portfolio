// All words and links on the site live in /content/*.json, so they can be
// edited from the Keystatic panel (/keystatic) without touching components.
import profileJson from "@/content/profile.json";
import homeJson from "@/content/home.json";
import builderJson from "@/content/builder.json";
import engineerJson from "@/content/engineer.json";
import mentorJson from "@/content/mentor.json";

export type Link = { label: string; href: string };
export type CheckItem = { text: string; done: boolean };
export type Quote = { text: string; by: string };
export type Entry = { title: string; detail: string };
export type CardItem = { tag: string; name: string; description: string; href: string };
export type ChapterKey = "builder" | "engineer" | "mentor";

export type Profile = {
  name: string;
  role: string;
  description: string;
  email: string;
  /** Country code + number, digits only. Empty hides WhatsApp everywhere. */
  whatsapp: string;
  github: string;
  linkedin: string;
  kaggle: string;
  cvFile: string;
  photos: Record<ChapterKey, string> & Record<`${ChapterKey}Alt`, string>;
  chapters: Record<ChapterKey, string>;
};

export type Home = {
  headlinePrefix: string;
  note: string;
  captions: Record<ChapterKey, string>;
  planTitle: string;
  plan: CheckItem[];
  roadmapTitle: string;
  roadmapText: string;
  roadmapLink: string;
  lookingTitle: string;
  lookingText: string;
  lookingLink: string;
  mentorNote: string;
  footerNote: string;
};

type ChapterBase = {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  photoCaption: string;
  ctaTitle: string;
  ctaButton: Link;
};

export type Builder = ChapterBase & {
  primaryCta: Link;
  secondaryCta: Link;
  stepsTitle: string;
  stepsNote: string;
  steps: { title: string; text: string }[];
  stackLine: string;
  statusTitle: string;
  statusIntro: string;
  status: CheckItem[];
};

export type Engineer = ChapterBase & {
  cvLabel: string;
  workTitle: string;
  projects: CardItem[];
  educationTitle: string;
  education: Entry[];
  honorsTitle: string;
  honors: Entry[];
  toolkitTitle: string;
  toolkit: { group: string; items: string[] }[];
  quotesTitle: string;
  quotes: Quote[];
};

export type Mentor = ChapterBase & {
  primaryCta: Link;
  secondaryCta: Link;
  teachTitle: string;
  topics: CardItem[];
  logTitle: string;
  log: Entry[];
  quotesTitle: string;
  quotes: Quote[];
};

export const profile = profileJson as Profile;
export const home = homeJson as Home;
export const builder = builderJson as Builder;
export const engineer = engineerJson as Engineer;
export const mentor = mentorJson as Mentor;

export const chapterPath: Record<ChapterKey, string> = {
  builder: "/builder",
  engineer: "/engineer",
  mentor: "/mentor",
};

const waDigits = (profile.whatsapp ?? "").replace(/\D/g, "");
/** wa.me opens a WhatsApp chat on phones and WhatsApp Web on computers. */
export const whatsappUrl = waDigits ? `https://wa.me/${waDigits}` : "";

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);
