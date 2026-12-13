import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

const buttonBase =
  "group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-[3px] px-6 text-[15px] font-semibold tracking-[0.01em] transition-[background-color,border-color,color,box-shadow,translate] duration-300 ease-out-expo";

/**
 * Sharp, rectangular buttons with a crimson accent:
 * - primary: solid red, brighter with a red glow on hover,
 * - secondary: dark with a thin red outline, filling red on hover,
 * - circle: a round outlined icon button (e.g. an arrow), filling red on hover.
 */
export const buttonStyles = {
  primary: cn(
    buttonBase,
    "bg-accent text-accent-fg shadow-[0_10px_30px_-12px_var(--glow)] hover:bg-[#ff1a14] hover:shadow-[0_14px_40px_-10px_rgb(230_0_0/0.65)]",
  ),
  secondary: cn(
    buttonBase,
    "border border-accent bg-elev/85 text-fg hover:bg-accent hover:text-accent-fg hover:shadow-[0_14px_40px_-14px_rgb(230_0_0/0.6)]",
  ),
  circle:
    "group grid size-14 shrink-0 place-items-center rounded-full border border-accent text-fg transition-[background-color,box-shadow,translate] duration-300 ease-out-expo hover:bg-accent hover:text-accent-fg hover:shadow-[0_0_30px_-6px_rgb(230_0_0/0.7)]",
};

export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="text-[12px] font-semibold tracking-[0.18em] text-muted uppercase">
      {index && <span className="text-accent-ink">{index}</span>}
      {index && <span className="mx-2 text-subtle">/</span>}
      {children}
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-2xl text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-[3.4rem]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-sm text-[15px] leading-relaxed text-muted md:pb-1.5">{description}</p>
      )}
    </div>
  );
}

/** Crimson emphasis for words in headlines. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="text-accent-ink not-italic">{children}</em>;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
