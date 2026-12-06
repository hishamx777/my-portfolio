import type { CSSProperties, ReactNode } from "react";
import { Header } from "./Header";
import { Polaroid } from "./Polaroid";
import { EraseLink } from "./EraseLink";
import { isExternal, profile, whatsappUrl, type CardItem, type ChapterKey, type Link, type Quote } from "@/lib/content";

/** Internal links get the erase transition, external ones open normally. */
export function SmartLink({ href, className, style, children }: { href: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  if (!href) return null; // a link cleared in the editor simply disappears
  return isExternal(href) ? (
    <a href={href} className={className} style={style}>
      {children}
    </a>
  ) : (
    <EraseLink href={href} className={className} style={style}>
      {children}
    </EraseLink>
  );
}

export function ChapterPage({ chapter, children }: { chapter: ChapterKey; children: ReactNode }) {
  return (
    <div className="wrap wrap-narrow">
      <Header current={chapter} />
      <main>{children}</main>
      <footer style={{ padding: "40px 0 48px", fontSize: 14, color: "var(--muted)" }}>{profile.name}, 2026</footer>
    </div>
  );
}

export function ChapterHero({
  chapter,
  kicker,
  title,
  intro,
  caption,
  actions,
  tilt = 2.5,
  focus = "50% 25%",
}: {
  chapter: ChapterKey;
  kicker: string;
  title: string;
  intro: string;
  caption: string;
  actions: ReactNode;
  tilt?: number;
  focus?: string;
}) {
  return (
    <section className="hero">
      <div style={{ flex: "999 1 540px", minWidth: 0 }}>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>{actions}</div>
      </div>
      <div style={{ flex: "1 1 300px", maxWidth: 380, margin: "12px auto 0" }}>
        <Polaroid
          src={profile.photos[chapter]}
          alt={profile.photos[`${chapter}Alt`]}
          caption={caption}
          tilt={tilt}
          ratio={4 / 5}
          focus={focus}
          tape
          priority
          sizes="(max-width: 700px) 90vw, 380px"
        />
      </div>
    </section>
  );
}

export function Actions({ primary, secondary }: { primary?: Link; secondary?: Link }) {
  return (
    <>
      {primary?.href && (
        <SmartLink href={primary.href} className="btn btn-solid">
          {primary.label}
        </SmartLink>
      )}
      {secondary?.href && (
        <SmartLink href={secondary.href} className="btn btn-line">
          {secondary.label}
        </SmartLink>
      )}
    </>
  );
}

export function SectionTitle({ title, note }: { title: string; note?: ReactNode }) {
  return (
    <div className="sec-title">
      <h2>{title}</h2>
      {note && <span className="hand">{note}</span>}
    </div>
  );
}

const tilts = [-1, 0.8, -0.6, 1, -0.8, 0.6];

export function CardGrid({ items }: { items: CardItem[] }) {
  return (
    <div className="cards">
      {items.map((it, i) => {
        const body = (
          <>
            <span className="tag">{it.tag}</span>
            <span className="name">{it.name}</span>
            <span className="desc">{it.description}</span>
          </>
        );
        const style = { transform: `rotate(${tilts[i % tilts.length]}deg)` };
        return it.href ? (
          <SmartLink key={it.name} href={it.href} className="card" style={style}>
            {body}
          </SmartLink>
        ) : (
          <div key={it.name} className="card" style={style}>
            {body}
          </div>
        );
      })}
    </div>
  );
}

export function Quotes({ items }: { items: Quote[] }) {
  return (
    <div className="cards">
      {items.map((q, i) => (
        <figure key={q.text} className="card" style={{ margin: 0, transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
          <blockquote className="hand" style={{ margin: 0, fontSize: 30, lineHeight: 1.2 }}>
            “{q.text}”
          </blockquote>
          <figcaption style={{ fontSize: 14, color: "var(--card-muted)" }}>{q.by}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Rows({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <ul className="rows">
      {items.map((r) => (
        <li key={r.title}>
          <div className="a">{r.title}</div>
          <div className="b">{r.detail}</div>
        </li>
      ))}
    </ul>
  );
}

export function CtaBox({ title, button }: { title: string; button: Link }) {
  return (
    <section className="cta-box">
      <h2>{title}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <SmartLink href={button?.href} className="btn btn-solid">
          {button.label}
        </SmartLink>
        <SmartLink href={whatsappUrl} className="btn btn-line">
          WhatsApp
        </SmartLink>
      </div>
    </section>
  );
}
