"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pointerMoved, trackPointer } from "@/lib/pointer";
import { cn } from "@/lib/utils";

/**
 * Tilts its content a few degrees toward the pointer and exposes the pointer position
 * as `--px`/`--py` (percentages) for light effects inside. Does nothing on touch
 * devices.
 */
export function TiltFrame({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    trackPointer();
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      // Ignore the page scrolling under a still cursor: the frame only follows the mouse itself.
      if (!pointerMoved()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
        el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-transform duration-700 ease-out-expo [transform:perspective(1600px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
