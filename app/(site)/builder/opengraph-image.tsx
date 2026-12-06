import { renderOg, ogSize } from "@/lib/og";
import { builder, profile } from "@/lib/content";

export const alt = `${profile.name}: ${builder.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: builder.kicker, title: builder.title, photoPath: profile.photos.builder });
}
