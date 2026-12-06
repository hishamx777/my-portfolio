import { renderOg, ogSize } from "@/lib/og";
import { home, profile } from "@/lib/content";

export const alt = `${profile.name}: ${`${home.headlinePrefix} ${profile.chapters.builder} + ${profile.chapters.engineer} + ${profile.chapters.mentor}`}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: profile.role, title: `${home.headlinePrefix} ${profile.chapters.builder} + ${profile.chapters.engineer} + ${profile.chapters.mentor}`, photoPath: profile.photos.builder });
}
