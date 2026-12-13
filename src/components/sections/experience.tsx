import { experience } from "@/content/experience";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { Accent, Container, SectionHeading, Tag } from "../ui";

/** "3 yrs" for finished roles; the current role is labelled instead. */
function duration(start: string, end: string) {
  const years = Number(end) - Number(start);
  if (!Number.isFinite(years)) return null;
  return years < 1 ? "< 1 yr" : `${years} yr${years === 1 ? "" : "s"}`;
}

/**
 * Career timeline. Each role is a numbered step: a large start year on the left (it stays
 * in view while you read the role), a node on a vertical rail, and the role in its own
 * card. The current role is highlighted in red.
 */
export function Experience() {
  const total = experience.length;

  return (
    <section id="experience" className="py-24 md:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title={
              <>
                A decade of <Accent>building</Accent> and leading
              </>
            }
            description="From agency generalist to principal engineer — the roles that shaped how I build software and teams."
          />
        </Reveal>

        <ol className="mt-16 md:mt-20">
          {experience.map((r, i) => {
            const current = r.end === "Present";
            const last = i === total - 1;
            const step = String(i + 1).padStart(2, "0");
            const length = current ? null : duration(r.start, r.end);

            return (
              <li
                key={`${r.company}-${r.start}`}
                className="grid grid-cols-[2.25rem_1fr] gap-x-4 sm:gap-x-6 md:grid-cols-[9.5rem_2.75rem_1fr] md:gap-x-8"
              >
                {/* Year (beside the rail on phones, in its own column on wider screens) */}
                <div className="col-start-2 row-start-1 pb-4 md:col-start-1 md:pb-0 md:text-right">
                  <div className="md:sticky md:top-32">
                    <p
                      className={cn(
                        "text-[2.25rem] leading-none font-bold tracking-[-0.045em] tabular-nums md:text-[2.75rem]",
                        current ? "text-accent-ink" : "text-fg",
                      )}
                    >
                      {r.start}
                    </p>
                    <p className="mt-2 font-mono text-[12px] tracking-[0.14em] text-muted uppercase">
                      → {r.end}
                    </p>
                    <p
                      className={cn(
                        "mt-3 inline-flex rounded-[3px] border px-2 py-1 font-mono text-[10.5px] tracking-[0.12em] uppercase",
                        current ? "border-accent/60 text-accent-ink" : "border-line text-subtle",
                      )}
                    >
                      {current ? "Now" : length}
                    </p>
                  </div>
                </div>

                {/* Rail: numbered node and the line down to the next step */}
                <div aria-hidden className="col-start-1 row-span-2 row-start-1 flex flex-col items-center md:col-start-2 md:row-span-1">
                  <span
                    className={cn(
                      "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border font-mono text-[11px] font-semibold md:size-11 md:text-xs",
                      current
                        ? "border-accent bg-accent text-accent-fg shadow-[0_0_0_6px_rgb(230_0_0/0.14),0_0_30px_rgb(230_0_0/0.45)]"
                        : "border-line-strong bg-bg text-fg",
                    )}
                  >
                    {step}
                  </span>
                  <span
                    className={cn(
                      "w-px flex-1",
                      last
                        ? "bg-gradient-to-b from-line-strong to-transparent"
                        : current
                          ? "bg-gradient-to-b from-accent to-line-strong"
                          : "bg-line-strong",
                    )}
                  />
                </div>

                {/* Role card */}
                <div className={cn("col-start-2 row-start-2 md:col-start-3 md:row-start-1", last ? "pb-0" : "pb-12 md:pb-16")}>
                  <Reveal delay={60}>
                    <article
                      data-spotlight=""
                      className={cn(
                        "relative overflow-hidden rounded-[6px] border bg-elev transition-[border-color] duration-300",
                        current ? "border-accent/50" : "border-line hover:border-line-strong",
                      )}
                    >
                      {current && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}

                      {/* Card header */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-sunken px-5 py-3 sm:px-7">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
                          Step {step} / {String(total).padStart(2, "0")}
                        </span>
                        <span className="hidden font-mono text-[11px] tracking-[0.1em] text-muted sm:inline">
                          {r.start} — {r.end}
                        </span>
                        <span className="text-[13px] text-subtle">{r.location}</span>
                        {current && (
                          <span className="ml-auto inline-flex items-center gap-1.5 rounded-[3px] bg-accent px-2 py-1 text-[10.5px] font-bold tracking-[0.14em] text-accent-fg uppercase">
                            <span className="size-1.5 rounded-full bg-white" /> Current role
                          </span>
                        )}
                      </div>

                      <div className="p-5 sm:p-7">
                        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{r.role}</h3>
                        <p className="mt-1.5 flex items-center gap-2 text-[15px] font-medium text-fg/80">
                          <span aria-hidden className="h-px w-4 bg-accent" />
                          {r.company}
                        </p>
                        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{r.summary}</p>

                        <ul className="mt-6 grid gap-3">
                          {r.highlights.map((h) => (
                            <li key={h} className="flex gap-3 text-[15px] leading-relaxed">
                              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent-ink" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <ul className="mt-7 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Technologies">
                          {r.stack.map((t) => (
                            <li key={t}>
                              <Tag>{t}</Tag>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
