"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

export const DUST_EVENT = "dust:go";

/** True when a click on this href should play the dust transition. */
function wantsDust(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const to = new URL(href, window.location.href);
  // Only real page changes inside the site: not other sites, not #anchors or ?queries on this page.
  return to.origin === window.location.origin && to.pathname !== window.location.pathname;
}

/**
 * A Link that asks <DustOverlay> to turn the page into dust before navigating.
 * Falls back to a normal navigation for new-tab clicks and reduced motion.
 */
export function DustLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!wantsDust(e, href)) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent(DUST_EVENT, { detail: { href } }));
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
