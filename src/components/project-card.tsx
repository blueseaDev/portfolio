import Link from "next/link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";
import { ProjectVisual } from "./project-visual";

/** The fields a card needs, so it can be rendered from a client component cheaply. */
export type ProjectCardData = Pick<
  Project,
  "slug" | "title" | "tagline" | "industry" | "year" | "color" | "visual" | "terminal" | "stack" | "metrics" | "categories"
>;

export function toCardData(p: Project): ProjectCardData {
  const { slug, title, tagline, industry, year, color, visual, terminal, stack, metrics, categories } = p;
  return { slug, title, tagline, industry, year, color, visual, terminal, stack, metrics, categories };
}

export function ProjectCard({
  project,
  activeSkill,
  emphasis,
}: {
  project: ProjectCardData;
  /** The selected skill, filled red on the card. */
  activeSkill?: string | null;
  /** Skills of the open category, shown brighter than the rest. */
  emphasis?: readonly string[];
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      prefetch
      data-cursor="View"
      className="group block rounded-3xl focus-visible:outline-offset-8"
    >
      <article>
        <ProjectVisual project={project} />

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
              {project.industry} · {project.year}
            </p>
            <h3 className="mt-2.5 text-2xl font-semibold tracking-tight">{project.title}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-muted">{project.tagline}</p>
          </div>
          <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills used">
          {project.stack.map((skill) => (
            <li
              key={skill}
              className={cn(
                "rounded-[3px] border px-2 py-1 font-mono text-[11px] transition-colors duration-300",
                skill === activeSkill
                  ? "border-accent bg-accent text-accent-fg"
                  : emphasis?.includes(skill)
                    ? "border-line-strong text-fg/90"
                    : "border-line text-subtle",
              )}
            >
              {skill}
            </li>
          ))}
        </ul>

        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs leading-snug text-subtle">{m.label}</dt>
              <dd className="text-lg font-semibold tracking-tight tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </Link>
  );
}
