"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { CategoryIcon as CategoryIconName, CategoryId } from "@/content/categories";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "./icons";
import { ProjectCard, type ProjectCardData } from "./project-card";
import { Reveal } from "./reveal";

export type SkillLink = { name: string; /** Slugs of this category's projects that use the skill. */ projects: string[] };
export type CategoryData = {
  id: CategoryId;
  title: string;
  icon: CategoryIconName;
  description: string;
  skills: SkillLink[];
  /** Slugs of every project in the category. */
  projects: string[];
};

/**
 * The Work section's body.
 *
 * 1. Technical categories as small horizontal cards (tabs).
 * 2. The workspace for the open category: its skills as small cards, then its projects.
 *    With nothing selected, the default category (Web Applications) is shown.
 * 3. Clicking a skill jumps to the first project that uses it, outlines every matching
 *    project and dims the rest. Clicking it again, Esc, or "Show all" clears it.
 */
export function WorkExplorer({
  categories,
  defaultCategory,
  projects,
}: {
  categories: CategoryData[];
  defaultCategory: CategoryId;
  projects: ProjectCardData[];
}) {
  const [selected, setSelected] = useState<CategoryId | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const openId = selected ?? defaultCategory;
  const open = categories.find((c) => c.id === openId) ?? categories[0];
  const shown = open.projects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is ProjectCardData => !!p);
  const matches = activeSkill ? shown.filter((p) => p.stack.includes(activeSkill)) : [];
  const categorySkills = open.skills.map((s) => s.name);

  useEffect(() => {
    if (!activeSkill) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setActiveSkill(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSkill]);

  const chooseCategory = (id: CategoryId) => {
    setSelected(id);
    setActiveSkill(null);
  };

  // Arrow keys move between category tabs (standard tab-list behaviour).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    const jump = e.key === "Home" ? 0 : e.key === "End" ? categories.length - 1 : null;
    if (!step && jump === null) return;
    e.preventDefault();
    const next = jump ?? (index + step + categories.length) % categories.length;
    chooseCategory(categories[next].id);
    const tab = tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role='tab']")[next];
    tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const selectSkill = (e: MouseEvent<HTMLAnchorElement>, skill: SkillLink) => {
    e.preventDefault();
    if (activeSkill === skill.name) {
      setActiveSkill(null);
      return;
    }
    setActiveSkill(skill.name);
    const card = document.getElementById(`project-${skill.projects[0]}`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    // Keyboard users land on the project's link, ready to open it.
    card.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
  };

  return (
    <>
      {/* 1. Categories */}
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Project categories"
        className="-mx-5 mt-14 flex snap-x gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-16 lg:grid-cols-5"
      >
        {categories.map((cat, i) => {
          const isOpen = cat.id === open.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={isOpen}
              aria-controls="workspace"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => chooseCategory(cat.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "group/tab relative flex w-[13.5rem] shrink-0 snap-start items-center gap-3 overflow-hidden rounded-[5px] border px-3 py-3 text-left transition-[background-color,border-color] duration-300 sm:w-auto",
                isOpen
                  ? "border-accent bg-[rgb(230_0_0/0.1)]"
                  : "border-line bg-elev hover:border-line-strong hover:bg-[rgb(var(--hi)/0.03)]",
              )}
            >
              {isOpen && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-[4px] border text-[18px] transition-colors duration-300",
                  isOpen
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-line-strong text-muted group-hover/tab:text-fg",
                )}
              >
                <CategoryIcon name={cat.icon} />
              </span>
              <span className="min-w-0">
                <span className={cn("block text-[13px] leading-snug font-semibold", isOpen ? "text-fg" : "text-fg/85")}>
                  {cat.title}
                </span>
                <span className="mt-0.5 block font-mono text-[10.5px] tracking-wide text-subtle">
                  {cat.projects.length} project{cat.projects.length === 1 ? "" : "s"}
                  {cat.id === defaultCategory && !selected && " · default"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Workspace */}
      <div
        role="tabpanel"
        id="workspace"
        aria-labelledby={`tab-${open.id}`}
        className="mt-5 overflow-clip rounded-[8px] border border-line-strong bg-elev/90 shadow-[0_40px_100px_-50px_var(--shadow-deep)]"
      >
        {/* Title bar */}
        <div className="flex h-11 items-center gap-3 border-b border-line bg-sunken px-4 sm:px-5">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
          </span>
          <span className="truncate font-mono text-[11px] text-subtle">
            ~/workspace/<span className="text-fg/80">{open.id}</span>
          </span>
          <span className="ml-auto hidden font-mono text-[11px] text-subtle sm:block">
            {shown.length} project{shown.length === 1 ? "" : "s"} · {open.skills.length} skills
          </span>
        </div>

        <div className="p-5 sm:p-7 md:p-9">
          {/* Category heading */}
          <div key={`head-${open.id}`} className="flex animate-rise items-start gap-4">
            <span className="hidden size-12 shrink-0 place-items-center rounded-[5px] border border-accent text-[24px] text-accent-ink sm:grid">
              <CategoryIcon name={open.icon} />
            </span>
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.025em] md:text-[1.75rem]">{open.title}</h3>
              <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-muted">{open.description}</p>
            </div>
          </div>

          {/* Skills as small horizontal cards */}
          <div ref={skillsRef} className="mt-7 scroll-mt-32">
            <p className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">Skills</p>
            <ul key={`skills-${open.id}`} className="mt-3 flex flex-wrap gap-2">
              {open.skills.map((skill, i) => {
                const count = skill.projects.length;
                const isActive = skill.name === activeSkill;
                const names = skill.projects
                  .map((slug) => projects.find((p) => p.slug === slug)?.title)
                  .filter(Boolean)
                  .join(", ");
                const base =
                  "flex items-center gap-2.5 rounded-[4px] border py-2 pr-2 pl-3 text-[13px] font-medium transition-[background-color,border-color,color] duration-200";
                return (
                  <li key={skill.name} className="animate-rise" style={{ animationDelay: `${i * 35}ms` }}>
                    {count ? (
                      <a
                        href={`#project-${skill.projects[0]}`}
                        onClick={(e) => selectSkill(e, skill)}
                        aria-current={isActive ? "true" : undefined}
                        title={`Used in: ${names}`}
                        className={cn(
                          base,
                          isActive
                            ? "border-accent bg-accent text-accent-fg"
                            : "border-line-strong bg-sunken text-fg/90 hover:border-accent hover:text-fg",
                        )}
                      >
                        {skill.name}
                        <span
                          aria-label={`${count} project${count > 1 ? "s" : ""}`}
                          className={cn(
                            "grid h-5 min-w-5 place-items-center rounded-[3px] px-1 font-mono text-[10px] tabular-nums",
                            isActive ? "bg-black/25 text-accent-fg" : "bg-fg/[0.07] text-muted",
                          )}
                        >
                          {count}
                        </span>
                      </a>
                    ) : (
                      <span title="Not used in a listed project yet" className={cn(base, "border-line text-subtle")}>
                        {skill.name}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Status bar: sticky under the header while a skill is selected */}
          <div
            className={cn(
              "z-20 mt-7 flex min-h-12 flex-wrap items-center gap-x-4 gap-y-2 rounded-[4px] border px-4 py-2.5 text-sm",
              activeSkill
                ? "sticky top-[96px] border-accent/60 bg-[var(--header-solid)] shadow-[0_12px_30px_-12px_var(--shadow-deep)]"
                : "border-line text-muted",
            )}
          >
            <p aria-live="polite" className="min-w-0 flex-1">
              {activeSkill ? (
                <>
                  <span className="mr-2 inline-block size-1.5 translate-y-[-2px] rounded-full bg-accent" />
                  <strong className="font-semibold text-fg">{activeSkill}</strong>
                  <span className="text-muted">
                    {" "}
                    — used in {matches.length} project{matches.length > 1 ? "s" : ""}:{" "}
                    {matches.map((m) => m.title).join(", ")}
                  </span>
                </>
              ) : (
                <>
                  Showing <strong className="font-semibold text-fg">{shown.length}</strong> project
                  {shown.length === 1 ? "" : "s"} in {open.title}. Pick a skill to jump to the projects that use it.
                </>
              )}
            </p>
            {activeSkill && (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => skillsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className="rounded-[3px] border border-line-strong px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-accent"
                >
                  ↑ Skills
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="rounded-[3px] border border-accent px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:bg-accent hover:text-accent-fg"
                >
                  Show all ✕
                </button>
              </div>
            )}
          </div>

          {/* Projects (re-mounted per category so they animate in) */}
          {shown.length ? (
            <div key={`grid-${open.id}`} className="mt-10 grid gap-x-10 gap-y-16 md:mt-12 md:grid-cols-2">
              {shown.map((project, i) => {
                const isMatch = !!activeSkill && project.stack.includes(activeSkill);
                return (
                  <Reveal key={project.slug} delay={(i % 2) * 100} className={i % 2 ? "md:mt-20" : undefined}>
                    <div
                      id={`project-${project.slug}`}
                      className={cn(
                        "relative scroll-mt-52 rounded-[1.6rem] transition-[opacity,outline-color] duration-500",
                        "outline outline-1 outline-offset-[12px]",
                        isMatch ? "outline-accent" : "outline-transparent",
                        activeSkill && !isMatch && "opacity-30 hover:opacity-70",
                      )}
                    >
                      {isMatch && (
                        <span className="absolute -top-3 left-5 z-10 rounded-[3px] bg-accent px-2 py-1 text-[10.5px] font-bold tracking-[0.14em] text-accent-fg uppercase shadow-[0_8px_20px_-8px_rgb(230_0_0/0.8)]">
                          Uses {activeSkill}
                        </span>
                      )}
                      <ProjectCard project={project} activeSkill={activeSkill} emphasis={categorySkills} />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <p className="mt-10 text-muted">No projects in this category yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
