import type { ReactNode } from "react";
import { site } from "@/content/site";

/* Profile summary styled as a code editor. Not used on the page at the moment; kept for reuse. */

const k = (t: string) => <span className="text-[#c084fc] dark:text-[#d8b4fe]">{t}</span>;
const p = (t: string) => <span className="text-fg/90">{t}</span>;
const s = (t: string) => <span className="text-accent-ink">&quot;{t}&quot;</span>;
const c = (t: string) => <span className="text-subtle italic">{t}</span>;
const list = (items: readonly string[]) => (
  <>
    [
    {items.map((it, i) => (
      <span key={it}>
        {s(it)}
        {i < items.length - 1 && ", "}
      </span>
    ))}
    ]
  </>
);

function Line({ n, children, indent = 0 }: { n: number; children?: ReactNode; indent?: number }) {
  return (
    <div className="flex">
      <span className="w-8 shrink-0 text-right text-subtle/60 select-none">{n}</span>
      <span className="whitespace-pre" style={{ paddingInlineStart: `${1.25 + indent * 1.1}rem` }}>
        {children}
      </span>
    </div>
  );
}

export function CodeCard() {
  return (
    <figure className="relative">
      <div
        aria-hidden
        className="absolute -inset-px rounded-[1.35rem] bg-gradient-to-b from-fg/15 via-line to-transparent"
      />
      <div className="relative overflow-hidden rounded-[1.3rem] bg-elev shadow-2xl shadow-black/10 dark:shadow-black/40">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="ml-3 font-mono text-xs text-subtle">engineer.ts</span>
          <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] text-accent-ink">
            main
          </span>
        </div>

        <pre
          className="overflow-x-auto py-5 pr-5 font-mono text-[12.5px] leading-[1.75] text-muted"
          aria-label="Profile summary as code"
        >
          <code>
            <Line n={1}>{c("// Hello there 👋")}</Line>
            <Line n={2}>
              {k("const")} {p("engineer")} = {"{"}
            </Line>
            <Line n={3} indent={1}>
              name: {s(site.name)},
            </Line>
            <Line n={4} indent={1}>
              role: {s(site.role)},
            </Line>
            <Line n={5} indent={1}>
              experience: {s(`${site.yearsOfExperience}+ years`)},
            </Line>
            <Line n={6} indent={1}>
              based: {s(site.location)},
            </Line>
            <Line n={7} indent={1}>
              stack: {"{"}
            </Line>
            <Line n={8} indent={2}>
              web: {list(["React", "Next.js", "TS"])},
            </Line>
            <Line n={9} indent={2}>
              api: {list(["Node", "Go", "Postgres"])},
            </Line>
            <Line n={10} indent={2}>
              ops: {list(["AWS", "K8s", "Terraform"])},
            </Line>
            <Line n={11} indent={1}>
              {"}"},
            </Line>
            <Line n={12} indent={1}>
              {p("ship")}: () =&gt; {s("to production")},
            </Line>
            <Line n={13}>
              {"}"};<span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-accent" />
            </Line>
          </code>
        </pre>
      </div>
    </figure>
  );
}
