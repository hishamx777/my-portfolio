import { config, fields, singleton } from "@keystatic/core";

/*
 * The editing panel lives at /keystatic.
 * - On your computer (npm run dev) it edits the files in /content directly.
 * - On the live site (after the one-time GitHub setup in docs/EDITING.md) it saves
 *   through GitHub: every Save is a commit to main, and Vercel redeploys in about a minute.
 * Each singleton below mirrors one file in /content; keep the field names in
 * sync with lib/content.ts.
 */

const REPO = "hishamx777/my-portfolio";

// `max` limits keep long text from breaking the layout (mostly the home board, where
// every note has a fixed spot). The editor shows the limit and refuses to save past it.
const text = (label: string, description?: string, max = 120) =>
  fields.text({ label, description, validation: { isRequired: true, length: { min: 1, max } } });
const longText = (label: string, description?: string, max = 400) =>
  fields.text({ label, description, multiline: true, validation: { isRequired: true, length: { min: 1, max } } });
/** Optional line: leave it empty and it is not shown. */
const optional = (label: string, max = 160) => fields.text({ label, description: "Optional. Leave empty to hide.", validation: { length: { max } } });
// Plain text, not fields.url: links can be "/builder" or "mailto:..." too.
const href = (label = "Link", description = "https://..., mailto:you@x.com or /builder") => fields.text({ label, description });
const link = (label: string) => fields.object({ label: text(`${label}: text`), href: href(`${label}: link`) });
const checklist = (label: string, max: number, itemMax: number) =>
  fields.array(fields.object({ text: text("Item", undefined, itemMax), done: fields.checkbox({ label: "Done (crossed out)" }) }), {
    label,
    description: `Up to ${max} items. Drag to reorder. Leave empty to hide.`,
    validation: { length: { max } },
    itemLabel: (p) => `${p.fields.done.value ? "✓" : "○"} ${p.fields.text.value}`,
  });
const quotes = (label: string) =>
  fields.array(fields.object({ text: longText("Quote (their real words)"), by: text("Who said it", "e.g. Aitronix student") }), {
    label,
    description: "Leave empty to hide the section.",
    validation: { length: { max: 6 } },
    itemLabel: (p) => p.fields.text.value,
  });
const entries = (label: string) =>
  fields.array(fields.object({ title: text("Title"), detail: longText("Detail") }), {
    label,
    description: "Add, remove or drag to reorder. Leave empty to hide the section.",
    itemLabel: (p) => p.fields.title.value,
  });
const cards = (label: string) =>
  fields.array(
    fields.object({
      tag: text("Small handwritten tag"),
      name: text("Name"),
      description: longText("Description"),
      href: href("Link", "Optional. Leave empty for a card without a link."),
    }),
    { label, description: "Add, remove or drag to reorder. Leave empty to hide the section.", itemLabel: (p) => p.fields.name.value },
  );
const photo = (label: string) => fields.image({ label, directory: "public/images", publicPath: "/images/", validation: { isRequired: true } });
const seo = {
  metaTitle: text("Title in Google and share previews"),
  metaDescription: longText("Description in Google and share previews"),
};

export default config({
  // GitHub mode is switched on with NEXT_PUBLIC_KEYSTATIC_STORAGE=github (see docs/EDITING.md).
  // Without it the panel edits local files, which only works on your computer.
  storage: process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" ? { kind: "github", repo: REPO } : { kind: "local" },
  ui: {
    brand: { name: "Hisham's site" },
    navigation: { "The whole site": ["profile", "home"], Chapters: ["builder", "engineer", "mentor"] },
  },
  singletons: {
    profile: singleton({
      label: "Profile, links and photos",
      path: "content/profile",
      format: { data: "json" },
      schema: {
        name: text("Name"),
        role: text("Role", "Shown under your name in share previews"),
        description: longText("Short description", "Used by Google for the home page"),
        email: text("Email"),
        whatsapp: fields.text({
          label: "WhatsApp number",
          description: "Country code and number, digits only, e.g. 201508278230. Leave empty to hide WhatsApp.",
          validation: { pattern: { regex: /^\d*$/, message: "Digits only, no + or spaces" } },
        }),
        github: href("GitHub"),
        linkedin: href("LinkedIn"),
        cvFile: fields.file({ label: "CV (PDF)", description: "Upload your CV. The Download CV button only shows when a file is here.", directory: "public/files", publicPath: "/files/" }),
        photos: fields.object(
          {
            builder: photo("Builder photo"),
            builderAlt: text("Builder photo: description for screen readers"),
            engineer: photo("Engineer photo"),
            engineerAlt: text("Engineer photo: description for screen readers"),
            mentor: photo("Mentor photo"),
            mentorAlt: text("Mentor photo: description for screen readers"),
          },
          { label: "Photos" },
        ),
        chapters: fields.object(
          { builder: text("Builder", undefined, 14), engineer: text("Engineer", undefined, 14), mentor: text("Mentor", undefined, 14) },
          { label: "Chapter names", description: "The three words in the headline and the menu" },
        ),
      },
    }),
    home: singleton({
      label: "Home: the plan board",
      path: "content/home",
      format: { data: "json" },
      schema: {
        headlinePrefix: text("Headline start", 'e.g. "Hisham ="', 20),
        note: text("Handwritten note next to the headline", undefined, 70),
        captions: fields.object(
          {
            builder: text("Builder photo caption", undefined, 36),
            engineer: text("Engineer photo caption", undefined, 36),
            mentor: text("Mentor photo caption", undefined, 36),
          },
          { label: "Photo captions" },
        ),
        planTitle: text("Sticky note title", undefined, 24),
        plan: checklist("Sticky note checklist", 5, 30),
        roadmapTitle: text("Roadmap note: title", undefined, 30),
        roadmapText: longText("Roadmap note: text", undefined, 150),
        roadmapLink: text("Roadmap note: link text", undefined, 30),
        lookingTitle: text("Looking-for note: title", undefined, 30),
        lookingText: longText("Looking-for note: text", undefined, 120),
        lookingLink: text("Looking-for note: link text", undefined, 30),
        mentorNote: text("Small note under the mentor photo", undefined, 60),
        footerNote: text("Footer line before your email", undefined, 60),
      },
    }),
    builder: singleton({
      label: "Chapter: builder (IQHire)",
      path: "content/builder",
      format: { data: "json" },
      schema: {
        ...seo,
        kicker: text("Handwritten line above the title"),
        title: text("Title"),
        intro: longText("Intro"),
        primaryCta: link("Main button"),
        secondaryCta: link("Second button"),
        photoCaption: text("Photo caption"),
        stepsTitle: text("Steps: section title"),
        stepsNote: optional("Steps: handwritten note", 60),
        steps: fields.array(fields.object({ title: text("Step name", undefined, 30), text: longText("Step text", undefined, 160) }), {
          label: "Steps",
          description: "Add, remove or drag to reorder. Leave empty to hide the section.",
          itemLabel: (p) => p.fields.title.value,
        }),
        stackLine: optional("Tech stack line"),
        statusTitle: text("Status: section title"),
        statusIntro: optional("Status: intro"),
        status: checklist("Status checklist", 10, 60),
        ctaTitle: text("Closing box: title"),
        ctaButton: link("Closing box button"),
      },
    }),
    engineer: singleton({
      label: "Chapter: engineer (work and CV)",
      path: "content/engineer",
      format: { data: "json" },
      schema: {
        ...seo,
        kicker: text("Handwritten line above the title"),
        title: text("Title"),
        intro: longText("Intro"),
        cvLabel: text("CV button text"),
        photoCaption: text("Photo caption"),
        workTitle: text("Projects: section title"),
        projects: cards("Projects"),
        educationTitle: text("Education: section title"),
        education: entries("Education"),
        honorsTitle: text("Honors: section title"),
        honors: entries("Honors"),
        toolkitTitle: text("Toolkit: section title"),
        toolkit: fields.array(
          fields.object({
            group: text("Group name", undefined, 30),
            items: fields.array(text("Tool", undefined, 30), { label: "Tools", itemLabel: (p) => p.value }),
          }),
          { label: "Toolkit groups", description: "Add, remove or drag to reorder. Leave empty to hide the section.", itemLabel: (p) => p.fields.group.value },
        ),
        quotesTitle: text("Quotes: section title"),
        quotes: quotes("Quotes from instructors"),
        ctaTitle: text("Closing box: title"),
        ctaButton: link("Closing box button"),
      },
    }),
    mentor: singleton({
      label: "Chapter: mentor (teaching)",
      path: "content/mentor",
      format: { data: "json" },
      schema: {
        ...seo,
        kicker: text("Handwritten line above the title"),
        title: text("Title"),
        intro: longText("Intro"),
        primaryCta: link("Main button"),
        secondaryCta: link("Second button"),
        photoCaption: text("Photo caption"),
        teachTitle: text("Topics: section title"),
        topics: cards("Topics I teach"),
        logTitle: text("Teaching log: section title"),
        log: entries("Teaching log"),
        quotesTitle: text("Student quotes: section title"),
        quotes: quotes("Student quotes"),
        ctaTitle: text("Closing box: title"),
        ctaButton: link("Closing box button"),
      },
    }),
  },
});
