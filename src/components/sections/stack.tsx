import { capabilities, principles } from "@/content/skills";
import { Reveal } from "../reveal";
import { Accent, Container, Eyebrow, SectionHeading } from "../ui";

export function Stack() {
  return (
    <section id="stack" className="relative isolate py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-sunken" />
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Capabilities"
            title={
              <>
                Full-stack, <Accent>deeply</Accent>
              </>
            }
            description="I'm most effective where product, frontend, backend and infrastructure meet — and comfortable going deep in any of them."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 80} className="h-full">
              <div data-spotlight="" className="group flex h-full flex-col rounded-2xl border border-line bg-elev p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-line-strong">
                <p className="font-mono text-xs text-subtle">0{i + 1}</p>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cap.description}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5 pt-1">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-fg/[0.045] px-2 py-1 text-[12.5px] text-fg/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal>
            <Eyebrow>How I work</Eyebrow>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((pr, i) => (
              <Reveal key={pr.title} delay={i * 80}>
                <div className="border-t border-line-strong pt-6">
                  <span className="text-3xl font-bold tracking-tight text-accent-ink tabular-nums">{i + 1}.</span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{pr.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{pr.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
