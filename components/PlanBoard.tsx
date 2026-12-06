import { Polaroid } from "./Polaroid";
import { Checklist } from "./Checklist";
import { EraseLink } from "./EraseLink";
import { home, profile } from "@/lib/content";

/*
 * Desktop: a 16:10 board, every item placed in % so the red strings (one SVG
 * in a 1600x1000 viewBox) stay attached at any width.
 * Phone (<1000px): items stack in story order along one red thread (see globals.css).
 * Items are written in story order, so phones and keyboard users meet them in that order;
 * on desktop each one is placed by its left/top.
 */
export function PlanBoard() {
  const p = profile.photos;
  return (
    <section className="board" aria-label="Plan board">
      <svg className="strings" aria-hidden="true" viewBox="0 0 1600 1000" preserveAspectRatio="none">
        <g fill="none" stroke="var(--pen)" strokeWidth="2.5" strokeLinecap="round">
          <path d="M256 70 Q 528 150 800 70" />
          <path d="M800 70 Q 1072 140 1344 60" />
          <path d="M256 70 Q 470 380 800 518" />
          <path d="M1344 60 Q 1130 370 800 518" />
          <path d="M256 70 Q 160 420 260 640" strokeDasharray="2 10" />
        </g>
        <g fill="var(--pen)">
          <circle cx="256" cy="70" r="9" />
          <circle cx="800" cy="70" r="9" />
          <circle cx="1344" cy="60" r="9" />
          <circle cx="800" cy="518" r="9" />
        </g>
      </svg>
      <svg className="thread" aria-hidden="true" viewBox="0 0 20 1000" preserveAspectRatio="none">
        <path d="M10 0 Q 2 125 10 250 T 10 500 T 10 750 T 10 1000" fill="none" stroke="var(--pen)" strokeWidth="2.5" />
      </svg>

      <Polaroid
        className="it"
        href="/builder"
        src={p.builder}
        alt={p.builderAlt}
        caption={home.captions.builder}
        tilt={-3}
        focus="50% 28%"
        pin
        priority
        style={{ left: "6%", top: "5%", width: "20%", padding: "1.1% 1.1% 1.4%" }}
      />

      <div className="it sticky" style={{ left: "38%", top: "4%", width: "24%", transform: "rotate(1.5deg)", padding: "1.6% 1.8%" }}>
        <span className="pin" aria-hidden="true" />
        <h2 style={{ margin: 0, fontWeight: 700, fontSize: "clamp(20px, 2.4cqw, 32px)", lineHeight: 1 }}>{home.planTitle}</h2>
        <div style={{ marginTop: 10, fontSize: "clamp(16px, 1.7cqw, 23px)", lineHeight: 1.25 }}>
          <Checklist items={home.plan} />
        </div>
      </div>

      <div className="it note" style={{ left: "3%", top: "60%", width: "29%", transform: "rotate(-1deg)" }}>
        <span className="pin" aria-hidden="true" />
        <div className="t">{home.roadmapTitle}</div>
        <div>{home.roadmapText}</div>
        <EraseLink href="/builder">{home.roadmapLink}</EraseLink>
      </div>

      <Polaroid
        className="it"
        href="/engineer"
        src={p.engineer}
        alt={p.engineerAlt}
        caption={home.captions.engineer}
        tilt={2.5}
        focus="50% 22%"
        pin
        priority
        style={{ left: "74%", top: "3%", width: "20%", padding: "1.1% 1.1% 1.4%" }}
      />

      <div
        className="it note"
        style={{ left: "68%", top: "55%", width: "28%", transform: "rotate(1.5deg)", border: "2px dashed var(--pen)", padding: "1.4% 1.6%", borderRadius: 14 }}
      >
        <span className="pin" aria-hidden="true" />
        <div className="t">{home.lookingTitle}</div>
        <div>{home.lookingText}</div>
        <EraseLink href="/engineer">{home.lookingLink}</EraseLink>
      </div>

      <Polaroid
        className="it"
        href="/mentor"
        src={p.mentor}
        alt={p.mentorAlt}
        caption={home.captions.mentor}
        tilt={-1.5}
        ratio={1 / 0.82}
        focus="50% 30%"
        pin
        style={{ left: "40%", top: "51%", width: "20%", padding: "1.1% 1.1% 1.4%" }}
      />

      <div className="it note" style={{ left: "63%", top: "88%", width: "20%", color: "var(--muted)", fontSize: "clamp(15px, 1.6cqw, 22px)", transform: "rotate(-2deg)" }}>
        <span className="pin" aria-hidden="true" />
        {home.mentorNote}
      </div>
    </section>
  );
}
