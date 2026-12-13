import Link from "next/link";
import { site } from "@/content/site";
import { HeroScene } from "../hero-scene";
import { ArrowUpRight } from "../icons";
import { buttonStyles, Container } from "../ui";

export function Hero() {
  const [titleLight, titleRed] = site.heroTitle;

  return (
    <section id="top" className="relative overflow-hidden pt-[8.5rem] pb-16 md:pt-40 md:pb-24">
      {/* Warm light (static gradients: animated blur filters are very slow without a GPU) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(44rem_30rem_at_8%_-4%,rgb(230_0_0/0.14),transparent_70%),radial-gradient(40rem_28rem_at_100%_6%,rgb(var(--hi)/0.035),transparent_70%),radial-gradient(36rem_26rem_at_80%_75%,rgb(230_0_0/0.07),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="flex animate-rise items-center gap-3 text-[12px] font-semibold tracking-[0.2em] text-muted uppercase">
              <span className="h-px w-8 bg-accent" />
              {site.role}
              <span className="text-accent-ink">/</span>
              {site.location.split(",")[0]}
            </p>

            <h1 className="mt-7 animate-rise text-[3rem] leading-[0.98] font-bold tracking-[-0.035em] [animation-delay:80ms] sm:text-[4.2rem] lg:text-[3.6rem] xl:text-[4.15rem]">
              <span className="block text-balance text-fg">{titleLight}</span>
              <span className="block text-balance text-accent-ink [text-shadow:0_0_40px_rgb(230_0_0/0.35)]">{titleRed}</span>
            </h1>

            <p className="mt-8 animate-rise text-xl leading-snug font-semibold tracking-[-0.01em] text-balance text-fg [animation-delay:160ms] sm:text-[1.4rem]">
              {site.heroLead}
            </p>
            <p className="mt-4 max-w-md animate-rise text-[16px] leading-[1.75] text-muted [animation-delay:200ms]">
              {site.heroDetail}
            </p>

            <div className="mt-10 flex animate-rise flex-wrap items-center gap-3 [animation-delay:260ms]">
              <Link href="/#work" className={buttonStyles.primary} data-magnetic="">
                <span>View selected work</span>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/#contact" className={buttonStyles.secondary} data-magnetic="">
                <span>Get in touch</span>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              {site.resumeUrl && (
                <a href={site.resumeUrl} className={buttonStyles.secondary} data-magnetic="">
                  Download CV
                </a>
              )}
            </div>

            {site.availability.open && (
              <p className="mt-8 flex animate-rise items-center gap-2.5 text-[13px] text-muted [animation-delay:320ms]">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping-slow rounded-full bg-accent" />
                  <span className="relative size-2 rounded-full bg-accent" />
                </span>
                {site.availability.label}
              </p>
            )}
          </div>

          <div className="min-w-0 animate-rise [animation-delay:200ms] lg:col-span-7">
            <HeroScene />
          </div>
        </div>

        <dl className="mt-14 grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line [animation-delay:400ms] md:mt-16 md:grid-cols-4">
          {site.stats.map((s) => (
            <div
              key={s.label}
              data-spotlight=""
              className="flex flex-col-reverse justify-end bg-bg/92 p-6 md:p-7"
            >
              <dt className="mt-3 text-[12px] leading-snug font-semibold tracking-[0.12em] text-muted uppercase">
                {s.label}
              </dt>
              <dd className="text-4xl font-bold tracking-[-0.05em] tabular-nums md:text-[3.25rem]">
                {s.value.replace("+", "")}
                {s.value.includes("+") && <span className="text-accent-ink">+</span>}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
