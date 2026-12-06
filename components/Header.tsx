import Link from "next/link";
import { EraseLink } from "./EraseLink";
import { ThemeToggle } from "./ThemeToggle";
import { chapterPath, profile, whatsappUrl, type ChapterKey } from "@/lib/content";

const keys: ChapterKey[] = ["builder", "engineer", "mentor"];

/** Home: name + contact links. Chapter pages: back link + chapter switcher. */
export function Header({ current }: { current?: ChapterKey }) {
  return (
    <header className="hdr">
      {current ? (
        <EraseLink href="/" className="nm">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          back to the board
        </EraseLink>
      ) : (
        <Link href="/" className="nm">
          {profile.name}
        </Link>
      )}

      {current ? (
        <nav aria-label="Chapters">
          {keys.map((k) =>
            k === current ? (
              <span key={k} className="hl" aria-current="page">
                {profile.chapters[k]}
              </span>
            ) : (
              <EraseLink key={k} href={chapterPath[k]} className="off">
                {profile.chapters[k]}
              </EraseLink>
            ),
          )}
        </nav>
      ) : (
        <nav aria-label="Contact">
          <a href={`mailto:${profile.email}`}>Email</a>
          {whatsappUrl && <a href={whatsappUrl}>WhatsApp</a>}
          {profile.github && <a href={profile.github}>GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          {profile.kaggle && <a href={profile.kaggle}>Kaggle</a>}
        </nav>
      )}

      <ThemeToggle />
    </header>
  );
}
