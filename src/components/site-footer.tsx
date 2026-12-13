import Link from "next/link";
import { site } from "@/content/site";
import { ArrowUp, SocialIcon } from "./icons";
import { Container } from "./ui";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © <CurrentYear /> {site.name}. Designed &amp; built with Next.js.
        </p>

        <div className="flex items-center gap-5">
          <ul className="flex items-center gap-1">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full transition-colors hover:bg-fg/5 hover:text-fg"
                >
                  <SocialIcon label={s.label} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <span className="h-5 w-px bg-line-strong" aria-hidden />
          <Link
            href="/#top"
            className="group inline-flex items-center gap-2 transition-colors hover:text-fg"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
