import { renderOg, ogSize } from "@/lib/og";
import { engineer, profile } from "@/lib/content";

export const alt = `${profile.name}: ${engineer.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: engineer.kicker, title: engineer.title, photoPath: profile.photos.engineer });
}
