import { Header } from "@/components/Header";
import { PlanBoard } from "@/components/PlanBoard";
import { EraseLink } from "@/components/EraseLink";
import { chapterPath, home, profile, whatsappUrl, type ChapterKey } from "@/lib/content";

const order: ChapterKey[] = ["builder", "engineer", "mentor"];

export default function Home() {
  return (
    <div className="wrap">
      <Header />
      <main>
        <section style={{ display: "flex", flexWrap: "wrap", gap: "12px 48px", alignItems: "flex-end", justifyContent: "space-between", padding: "clamp(16px, 3vw, 36px) 0" }}>
          <h1 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(42px, 6.6vw, 104px)", lineHeight: 1.02, letterSpacing: "-0.045em", flex: "999 1 620px" }}>
            {home.headlinePrefix}{" "}
            {order.map((k, i) => (
              <span key={k}>
                <EraseLink href={chapterPath[k]} className="hl">
                  {profile.chapters[k]}
                </EraseLink>
                {i < order.length - 1 ? " + " : ""}
              </span>
            ))}
          </h1>
          <p className="hand" style={{ margin: "0 0 10px", flex: "1 1 260px", maxWidth: 320, fontSize: "clamp(26px, 2.4vw, 34px)", lineHeight: 1.1, color: "var(--pen)", transform: "rotate(-2deg)" }}>
            {home.note}
          </p>
        </section>
        <PlanBoard />
      </main>
      <footer style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", alignItems: "baseline", padding: "32px 0 48px" }}>
        <p className="hand" style={{ margin: 0, fontSize: 28, color: "var(--pen)" }}>
          {home.footerNote} <a href={`mailto:${profile.email}`} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>{profile.email}</a>
          {whatsappUrl && (
            <>
              {" "}or{" "}
              <a href={whatsappUrl} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
                WhatsApp
              </a>
            </>
          )}
        </p>
        <p style={{ margin: 0, fontSize: 14, color: "var(--muted)" }}>{profile.name}, 2026</p>
      </footer>
    </div>
  );
}
