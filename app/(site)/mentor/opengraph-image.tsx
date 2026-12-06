import { renderOg, ogSize } from "@/lib/og";
import { mentor, profile } from "@/lib/content";

export const alt = `${profile.name}: ${mentor.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: mentor.kicker, title: mentor.title, photoPath: profile.photos.mentor });
}
