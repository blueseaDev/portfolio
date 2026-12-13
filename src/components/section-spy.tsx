"use client";

import { useEffect } from "react";

/**
 * Tracks which home-page section is in the middle of the viewport and exposes it as
 * `data-section` on <html>. The header styles its active link from that attribute,
 * so the (persistent) header needs no client state of its own.
 */
export function SectionSpy({ ids }: { ids: readonly string[] }) {
  useEffect(() => {
    const root = document.documentElement;
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) root.dataset.section = entry.target.id;
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      delete root.dataset.section;
    };
  }, [ids]);

  return null;
}
