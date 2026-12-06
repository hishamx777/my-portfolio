import type { Metadata } from "next";
import { Actions, ChapterHero, ChapterPage, CtaBox, SectionTitle } from "@/components/Chapter";
import { Checklist } from "@/components/Checklist";
import { builder as c } from "@/lib/content";

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  openGraph: { title: c.metaTitle, description: c.metaDescription },
};

const tilts = [-1, 0.8, -0.6, 1.2, -0.8];

export default function BuilderPage() {
  return (
    <ChapterPage chapter="builder">
      <ChapterHero
        chapter="builder"
        kicker={c.kicker}
        title={c.title}
        intro={c.intro}
        caption={c.photoCaption}
        focus="50% 28%"
        actions={<Actions primary={c.primaryCta} secondary={c.secondaryCta} />}
      />

      {c.steps.length > 0 && (
      <section className="sec">
        <SectionTitle title={c.stepsTitle} note={c.stepsNote} />
        <ol className="cards" style={{ listStyle: "none", margin: 0, padding: 0, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          {c.steps.map((s, i) => (
            <li key={s.title} className="card ruled" style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
              <span className="tag">
                {i + 1}. {s.title}
              </span>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        {c.stackLine && <p style={{ margin: "24px 0 0", fontSize: 15, color: "var(--muted)" }}>{c.stackLine}</p>}
      </section>
      )}

      {c.status.length > 0 && (
      <section className="sec" style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 300px" }}>
          <SectionTitle title={c.statusTitle} />
          {c.statusIntro && <p style={{ margin: 0, maxWidth: 360, fontSize: 17, lineHeight: 1.6, color: "var(--muted)" }}>{c.statusIntro}</p>}
        </div>
        <div className="sticky" style={{ flex: "999 1 420px", maxWidth: 560, padding: "28px 30px", transform: "rotate(-1deg)", fontSize: 27, lineHeight: 1.3 }}>
          <Checklist items={c.status} />
        </div>
      </section>
      )}

      <CtaBox title={c.ctaTitle} button={c.ctaButton} />
    </ChapterPage>
  );
}
