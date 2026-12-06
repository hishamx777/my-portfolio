"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

export const DUST_EVENT = "dust:go";

/**
 * A Link that asks <DustOverlay> to turn the page into dust before navigating.
 * Falls back to a normal navigation for new-tab clicks and reduced motion.
 */
export function DustLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.location.pathname === href) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent(DUST_EVENT, { detail: { href } }));
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
