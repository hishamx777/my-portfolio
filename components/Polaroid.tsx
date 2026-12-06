import Image from "next/image";
import type { CSSProperties } from "react";
import { EraseLink } from "./EraseLink";

type Props = {
  src: string;
  alt: string;
  caption: string;
  /** degrees */
  tilt?: number;
  /** width / height of the photo */
  ratio?: number;
  focus?: string;
  href?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  pin?: boolean;
  tape?: boolean;
};

export function Polaroid({
  src,
  alt,
  caption,
  tilt = 0,
  ratio = 1 / 1.05,
  focus = "50% 25%",
  href,
  sizes = "(max-width: 1000px) 340px, 22vw",
  priority,
  className = "",
  style,
  pin,
  tape,
}: Props) {
  const inner = (
    <>
      {pin && <span className="pin" aria-hidden="true" />}
      {tape && <span className="tape" aria-hidden="true" />}
      <span className="photo" style={{ aspectRatio: ratio, display: "block" }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: focus }} />
      </span>
      <span className="cap" style={{ display: "block" }}>
        {caption}
      </span>
    </>
  );
  const cls = `polaroid ${className}`;
  const st = { transform: `rotate(${tilt}deg)`, ...style };
  return href ? (
    <EraseLink href={href} className={cls} style={st}>
      {inner}
    </EraseLink>
  ) : (
    <div className={cls} style={st}>
      {inner}
    </div>
  );
}
