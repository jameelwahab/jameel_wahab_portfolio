"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type HashLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

/**
 * next/link for in-page anchors like "/#projects". next/link does nothing when the
 * URL already ends in that hash, so when the target is on the current page we
 * scroll to it ourselves (CSS scroll-behavior and scroll-padding still apply).
 */
export default function HashLink({ href, onClick, ...rest }: HashLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const url = new URL(href, window.location.href);
    if (!url.hash || url.pathname !== window.location.pathname) return;

    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView();
    if (window.location.hash !== url.hash) window.history.pushState(window.history.state, "", url.hash);
  }

  return <Link href={href} onClick={handleClick} {...rest} />;
}
