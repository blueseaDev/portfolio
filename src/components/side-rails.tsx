import Link from "next/link";
import { site } from "@/content/site";
import { Moon, SocialIcon, Sun } from "./icons";
import { LocalTime } from "./local-time";

/*
 * Two thin rails in the empty margins either side of the page, on wide screens only
 * (see `.side-rail` in globals.css for when they show and where they sit):
 * - left: the local time in Tashkent with a sun or moon for the day/night theme, a
 *   section index that highlights the section you are in, and a scroll-progress line;
 * - right: "Open to work", the contact links, and the email address running down to
 *   the bottom edge.
 * Everything is static apart from the clock and the scroll line (a CSS scroll-driven
 * transform), so they cost next to nothing to draw.
 */
export function SideRails() {
  return (
    <>
      <aside className="side-rail side-rail-left" aria-label="Page index">
        <p className="flex flex-col items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-muted uppercase">
          <span title="Day theme (07:00–20:00 in Tashkent)" className="text-accent-ink dark:hidden">
            <Sun className="size-4" />
          </span>
          <span title="Night theme (20:00–07:00 in Tashkent)" className="hidden text-accent-ink dark:inline">
            <Moon className="size-4" />
          </span>
          <span className="rail-vertical">
            Tashkent <span className="text-fg">
              <LocalTime timeZone={site.timeZone} />
            </span>
          </span>
        </p>

        <nav aria-label="Sections">
          <ol className="flex flex-col gap-1.5">
            {site.nav.map((item, i) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} data-rail={item.id} className="rail-link" aria-label={item.label}>
                  <span className="rail-num">0{i + 1}</span>
                  <span className="rail-tick" aria-hidden />
                  <span className="rail-label" aria-hidden>
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div aria-hidden className="flex flex-col items-center gap-4">
          <span className="rail-vertical text-[10.5px] font-semibold tracking-[0.32em] text-subtle uppercase">Scroll</span>
          <span className="rail-progress" />
        </div>
      </aside>

      <aside className="side-rail side-rail-right" aria-label="Contact links">
        {site.availability.open ? (
          <p className="flex flex-col items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-muted uppercase">
            <span className="size-2 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]" />
            <span className="rail-vertical">Open to work</span>
          </p>
        ) : (
          <span />
        )}

        <ul className="flex flex-col items-center gap-2">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                aria-label={s.label}
                title={`${s.label} · ${s.handle}`}
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-fg"
              >
                <SocialIcon label={s.label} className="size-4" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-4">
          <a
            href={`mailto:${site.email}`}
            className="rail-vertical font-mono text-[11.5px] tracking-[0.12em] text-muted transition-colors hover:text-accent-ink"
          >
            {site.email}
          </a>
          <span aria-hidden className="rail-line" />
        </div>
      </aside>
    </>
  );
}
