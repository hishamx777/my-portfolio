import type { Metadata } from "next";
import { CardGrid, ChapterHero, ChapterPage, CtaBox, Quotes, Rows, SectionTitle, SmartLink } from "@/components/Chapter";
import { engineer as c, profile } from "@/lib/content";

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  openGraph: { title: c.metaTitle, description: c.metaDescription },
};

export default function EngineerPage() {
  return (
    <ChapterPage chapter="engineer">
      <ChapterHero
        chapter="engineer"
        kicker={c.kicker}
        title={c.title}
        intro={c.intro}
        caption={c.photoCaption}
        tilt={-2}
        focus="50% 22%"
        actions={
          <>
            {profile.cvFile && (
              <a href={profile.cvFile} className="btn btn-solid" download>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
                </svg>
                {c.cvLabel}
              </a>
            )}
            <a href={c.ctaButton.href} className={`btn ${profile.cvFile ? "btn-line" : "btn-solid"}`}>
              {profile.email}
            </a>
          </>
        }
      />

      {c.projects.length > 0 && (
      <section className="sec">
        <SectionTitle
          title={c.workTitle}
          note={
            <SmartLink href={profile.github} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
              all repos on GitHub
            </SmartLink>
          }
        />
        <CardGrid items={c.projects} />
      </section>
      )}

      <section className="sec" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 48 }}>
        {(c.education.length > 0 || c.honors.length > 0) && (
        <div>
          {c.education.length > 0 && <SectionTitle title={c.educationTitle} />}
          <Rows items={c.education} />
          {c.honors.length > 0 && (
            <div style={{ marginTop: 36 }}>
              <SectionTitle title={c.honorsTitle} />
              <Rows items={c.honors} />
            </div>
          )}
        </div>
        )}
        {c.toolkit.length > 0 && (
        <div>
          <SectionTitle title={c.toolkitTitle} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {c.toolkit.map((g) => (
              <div key={g.group}>
                <div className="hand" style={{ fontSize: 24, color: "var(--pen)" }}>
                  {g.group}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
                  {g.items.map((x) => (
                    <span key={x} className="chip">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        )}
      </section>

      {c.quotes.length > 0 && (
        <section className="sec">
          <SectionTitle title={c.quotesTitle} />
          <Quotes items={c.quotes} />
        </section>
      )}

      <CtaBox title={c.ctaTitle} button={c.ctaButton} />
    </ChapterPage>
  );
}
