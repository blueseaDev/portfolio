import { site } from "@/content/site";
import { CopyEmail } from "../copy-email";
import { ArrowUpRight, Mail, SocialIcon } from "../icons";
import { Reveal } from "../reveal";
import { Accent, buttonStyles, Container, Eyebrow } from "../ui";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20rem] left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(230_0_0/0.2),transparent)]"
      />

      <Container className="relative text-center">
        <Reveal>
          <div className="flex justify-center">
            <Eyebrow index="05">Contact</Eyebrow>
          </div>
          <h2 className="mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance md:text-7xl">
            Let&apos;s build something <Accent>worth</Accent> maintaining.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Hiring for a senior or staff role, or need an experienced hand on a tricky product? I
            reply to every message within two working days.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <a
            href={`mailto:${site.email}`}
            className="group mt-12 inline-flex items-center gap-3 text-2xl font-medium tracking-tight md:text-4xl"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px]">
              {site.email}
            </span>
            <ArrowUpRight className="size-6 text-accent-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 md:size-8" />
          </a>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${site.email}`} className={buttonStyles.primary} data-magnetic="">
              <Mail className="size-4" />
              Send an email
            </a>
            <CopyEmail email={site.email} />
          </div>

          <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg"
                >
                  <SocialIcon label={s.label} className="size-4" />
                  {s.label}
                  <span className="text-subtle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
