import { site } from "@/content/site";
import { LocalTime } from "../local-time";
import { Reveal } from "../reveal";
import { Accent, Container, Eyebrow } from "../ui";

export function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow index="04">About</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-balance md:text-5xl">
              Good software is a <Accent>team sport</Accent> played over years.
            </h2>
          </Reveal>

          <Reveal delay={120} className="mt-12">
            <ProfileCard />
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pt-14">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            {site.about.map((para, i) => (
              <p key={i} className={i === 0 ? "text-fg" : undefined}>
                {para}
              </p>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              {site.currently.map((item) => (
                <div key={item.label} className="grid grid-cols-3 gap-4 py-4 text-[15px]">
                  <dt className="text-subtle">{item.label}</dt>
                  <dd className="col-span-2">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ProfileCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-elev p-6">
      <div
        aria-hidden
        className="absolute -top-28 -right-28 size-72 bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />
      <div className="relative flex items-center gap-5">
        {/* Replace with <Image src="/portrait.jpg" … /> to use a photo. */}
        <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-accent text-3xl font-extrabold tracking-tight text-white">
          {site.initials}
        </div>
        <div>
          <p className="text-lg font-semibold tracking-tight">{site.name}</p>
          <p className="text-sm text-muted">{site.role}</p>
        </div>
      </div>
      <dl className="relative mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm">
        <div className="bg-elev p-4">
          <dt className="text-subtle">Based in</dt>
          <dd className="mt-1">{site.location}</dd>
        </div>
        <div className="bg-elev p-4">
          <dt className="text-subtle">Local time</dt>
          <dd className="mt-1 font-mono">
            <LocalTime timeZone={site.timeZone} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
