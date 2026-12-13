"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Close, Menu } from "./icons";

type Item = { id: string; label: string };

export function MobileMenu({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-12 place-items-center rounded-[3px] border border-accent bg-elev/90 text-fg transition-colors hover:bg-accent"
      >
        {open ? <Close className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-3 top-[calc(100%+0.5rem)] animate-rise rounded-[6px] border border-line-strong bg-[var(--header-solid)] p-2 shadow-[0_30px_80px_-20px_var(--shadow-deep)] sm:inset-x-8"
        >
          <ul>
            {items.map((item, i) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-[3px] px-4 py-4 text-lg font-semibold tracking-tight text-fg transition-colors hover:bg-fg/[0.05] hover:text-accent-ink"
                >
                  {item.label}
                  <span className="font-mono text-xs text-accent-ink">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
