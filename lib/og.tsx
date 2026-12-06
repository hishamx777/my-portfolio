import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { profile } from "@/lib/content";

export const ogSize = { width: 1200, height: 630 };

// Cached so the previews are prerendered at build time (no file reads at request time).
async function loadAssets(publicPath: string) {
  "use cache";
  const b64 = (b: Buffer) => b.toString("base64");
  // Photos live under /public/images (the editor may put them in a subfolder).
  const rel = normalize(publicPath).replace(/^[/\\]*images[/\\]/, "");
  const type = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png" }[extname(rel).toLowerCase()];
  const safe = type && !rel.startsWith("..") && publicPath.startsWith("/images/");
  const [bricolage, caveat, img] = await Promise.all([
    readFile(join(process.cwd(), "assets", "og", "bricolage-800.woff")).then(b64),
    readFile(join(process.cwd(), "assets", "og", "caveat-700.woff")).then(b64),
    // A missing or unsupported photo (e.g. .webp) gives a preview without the photo, not a failed build.
    safe ? readFile(join(process.cwd(), "public", "images", rel)).then(b64, () => "") : Promise.resolve(""),
  ]);
  return { bricolage, caveat, img: img ? `data:image/${type};base64,${img}` : "" };
}

/** Share preview: graph paper, a handwritten kicker, the headline and a taped photo. */
export async function renderOg({ kicker, title, photoPath }: { kicker: string; title: string; photoPath: string }) {
  const a = await loadAssets(photoPath);
  const bricolage = Buffer.from(a.bricolage, "base64");
  const caveat = Buffer.from(a.caveat, "base64");
  const img = a.img;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 72px",
          backgroundColor: "#f7f9fc",
          backgroundImage: "linear-gradient(#dfe6f3 2px, transparent 2px), linear-gradient(90deg, #dfe6f3 2px, transparent 2px)",
          backgroundSize: "36px 36px",
          color: "#14213d",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontFamily: "Caveat", fontSize: 48, color: "#c8243a", transform: "rotate(-2deg)" }}>{kicker}</div>
          <div style={{ fontFamily: "Bricolage", fontSize: 72, lineHeight: 1.02, letterSpacing: -3, marginTop: 12 }}>{title}</div>
          <div style={{ fontFamily: "Bricolage", fontSize: 28, marginTop: 36, color: "#46536f" }}>{profile.name}</div>
        </div>
        {img && <div style={{ display: "flex", flexDirection: "column", background: "#fff", padding: 16, transform: "rotate(3deg)", boxShadow: "0 18px 36px rgba(10,20,40,.25)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={img} width={330} height={410} style={{ objectFit: "cover", objectPosition: "50% 25%" }} alt="" />
        </div>}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: bricolage, weight: 800, style: "normal" },
        { name: "Caveat", data: caveat, weight: 700, style: "normal" },
      ],
    },
  );
}
