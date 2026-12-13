import Link from "next/link";
import { site } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { MobileMenu } from "./mobile-menu";

/**
 * Full-width header bar: a large wide-tracked wordmark with a red full stop, the main
 * navigation with a red underline on the current section, and an outlined call to action.
 * It compacts and turns more solid as the page scrolls (see `.header-bar` in globals.css).
 */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="header-bar relative border-b border-line bg-[var(--header-bg)]">
        <div className="header-row mx-auto flex h-[88px] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Wordmark */}
          <Link href="/" className="group flex min-w-0 flex-col" aria-label={`${site.name} — home`}>
            <span className="truncate text-[1.15rem] leading-none font-extrabold tracking-[0.2em] text-fg uppercase sm:text-[1.45rem]">
              {site.name}
              <span className="text-accent transition-colors group-hover:text-fg">.</span>
            </span>
            <span className="mt-1.5 hidden truncate text-[10.5px] font-semibold tracking-[0.32em] text-subtle uppercase sm:block">
              {site.role}
            </span>
          </Link>

          {/* Primary navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    data-nav={item.id}
                    className="relative block px-4 py-2.5 text-[15.5px] font-medium text-fg/75 transition-colors duration-300 hover:text-fg after:absolute after:inset-x-4 after:bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent after:shadow-[0_0_10px_var(--accent)] after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Status and call to action */}
          <div className="flex items-center gap-4">
            {site.availability.open && (
              <span className="hidden items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase xl:inline-flex">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping-slow rounded-full bg-accent" />
                  <span className="relative size-2 rounded-full bg-accent" />
                </span>
                Available
              </span>
            )}
            <Link
              href="/#contact"
              data-magnetic=""
              className="group hidden h-12 items-center gap-3 rounded-[3px] border border-accent bg-elev/90 px-6 text-[15px] font-semibold text-fg transition-[background-color,color,box-shadow] duration-300 hover:bg-accent hover:text-white hover:shadow-[0_10px_34px_-10px_rgb(230_0_0/0.7)] sm:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <MobileMenu items={site.nav} />
          </div>
        </div>
      </div>
    </header>
  );
}
