import type { Metadata } from "next";
import { Actions, CardGrid, ChapterHero, ChapterPage, CtaBox, Quotes, Rows, SectionTitle } from "@/components/Chapter";
import { mentor as c } from "@/lib/content";

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  openGraph: { title: c.metaTitle, description: c.metaDescription },
};

export default function MentorPage() {
  return (
    <ChapterPage chapter="mentor">
      <ChapterHero
        chapter="mentor"
        kicker={c.kicker}
        title={c.title}
        intro={c.intro}
        caption={c.photoCaption}
        focus="50% 30%"
        actions={<Actions primary={c.primaryCta} secondary={c.secondaryCta} />}
      />

      {c.topics.length > 0 && (
        <section className="sec">
          <SectionTitle title={c.teachTitle} />
          <CardGrid items={c.topics} />
        </section>
      )}

      {c.log.length > 0 && (
        <section className="sec">
          <SectionTitle title={c.logTitle} />
          <div style={{ maxWidth: 760 }}>
            <Rows items={c.log} />
          </div>
        </section>
      )}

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
