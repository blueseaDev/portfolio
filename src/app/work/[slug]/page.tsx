import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { buttonStyles, Container, Eyebrow, Tag } from "@/components/ui";
import { getNextProject, getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.industry} case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  const meta = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: `${project.duration} · ${project.year}` },
    { label: "Team", value: project.team },
    { label: "Industry", value: project.industry },
  ];

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden pt-36 pb-14 md:pt-44">
        <Container className="relative">
          <Link
            href="/#work"
            className="group inline-flex animate-rise items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            All work
          </Link>

          <div className="mt-10 animate-rise [animation-delay:80ms]">
            <Eyebrow>
              Case study · {project.industry}
            </Eyebrow>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-0.045em] md:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-balance text-muted md:text-2xl">
              {project.tagline}
            </p>
          </div>

          <dl className="mt-12 grid animate-rise grid-cols-2 gap-6 border-t border-line pt-8 [animation-delay:160ms] md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
                  {m.label}
                </dt>
                <dd className="mt-2 text-[15px]">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Container>
        <div className="animate-rise [animation-delay:240ms]">
          <ProjectVisual project={project} className="rounded-3xl" />
        </div>

        {/* Metrics */}
        <Reveal>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse bg-bg p-7">
                <dt className="mt-2 text-sm text-muted">{m.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.04em] tabular-nums md:text-5xl">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Body */}
        <div className="mx-auto max-w-5xl py-20 md:py-28">
          <Block title="Overview">
            <p className="text-xl leading-relaxed text-fg">{project.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.stack.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Context">
            <p>{project.context}</p>
          </Block>

          <Block title="The challenge">
            <p>{project.challenge}</p>
          </Block>

          <Block title="Approach">
            <ol className="grid gap-8">
              {project.approach.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[auto_1fr] gap-5">
                  <span className="text-3xl leading-none font-bold tracking-tight text-accent-ink tabular-nums">
                    {i + 1}.
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{step.title}</h3>
                    <p className="mt-2">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Engineering highlights">
            <BulletList items={project.architecture} />
          </Block>

          <Block title="Outcome">
            <BulletList items={project.outcome} />
          </Block>

          {(project.links?.live || project.links?.repo) && (
            <Block title="Links">
              <div className="flex flex-wrap gap-3">
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noreferrer" className={buttonStyles.primary}>
                    Visit live site <ArrowUpRight className="size-4" />
                  </a>
                )}
                {project.links.repo && (
                  <a href={project.links.repo} target="_blank" rel="noreferrer" className={buttonStyles.secondary}>
                    View source <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </Block>
          )}
        </div>
      </Container>

      {/* Next project */}
      <section className="border-t border-line">
        <Container className="py-20 md:py-28">
          <Link href={`/work/${next.slug}`} prefetch className="group grid items-center gap-10 md:grid-cols-2">
            <div>
              <Eyebrow>Next case study</Eyebrow>
              <p className="mt-5 flex items-center gap-4 text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
                {next.title}
                <ArrowUpRight className="size-8 text-accent-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 md:size-10" />
              </p>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{next.tagline}</p>
            </div>
            <ProjectVisual project={next} />
          </Link>
        </Container>
      </section>
    </article>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
        <h2 className="font-mono text-xs tracking-[0.16em] text-subtle uppercase md:col-span-3 md:pt-1.5">
          {title}
        </h2>
        <div className="text-[17px] leading-relaxed text-muted md:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent-ink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
