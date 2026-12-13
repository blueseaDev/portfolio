"use client";

import { useEffect, useRef } from "react";

/** Things that count as clickable: the light shows around the cursor over these. */
const HOT =
  "a[href], button:not(:disabled), [role='button'], [role='tab'], summary, label[for], select, [data-cursor], input:is([type='checkbox'], [type='radio'], [type='submit'], [type='button'])";
const MAGNET_STRENGTH = 0.25;
/** The light is centred a little below-right of the arrow's tip, around its body. */
const GLOW_OFFSET = 11;

/**
 * Companion to the arrow cursor in globals.css. The arrow itself is a native CSS cursor
 * (drawn by the operating system, so it costs nothing and never lags). This component
 * only does the cheap extras:
 * - over clickable things, a soft red light radiates around the cursor (`.cursor-glow`);
 *   it is moved only while visible, and its animation runs only while visible,
 * - elements with `data-cursor="…"` show a small label beside the arrow (e.g. "View"),
 * - `data-magnetic` buttons lean slightly toward the pointer,
 * - `[data-spotlight]` cards receive the pointer position for their hover glow.
 * Mouse only; touch screens keep their normal behaviour.
 */
export function CursorEffects() {
  const glowRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const glow = glowRef.current;
    if (!glow) return;

    const root = document.documentElement;
    const pointer = { x: -100, y: -100, seen: false };
    let hot: Element | null = null;
    let magnet: { el: HTMLElement; rect: DOMRect } | null = null;

    const placeGlow = () => {
      glow.style.transform = `translate3d(${pointer.x + GLOW_OFFSET}px, ${pointer.y + GLOW_OFFSET}px, 0)`;
    };

    const setHot = (target: Element | null) => {
      if (target === hot) return;
      hot = target;
      if (hot) placeGlow(); // jump to the pointer before fading in
      root.classList.toggle("cursor-hot", Boolean(hot));
      const label = hot?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (tagRef.current && label) tagRef.current.textContent = label;
      root.classList.toggle("cursor-label", Boolean(label));

      const magnetic = hot?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet && magnet.el !== magnetic) {
        magnet.el.style.translate = "";
        magnet = null;
      }
      if (magnetic && !magnet) {
        magnetic.style.translate = "";
        magnet = { el: magnetic, rect: magnetic.getBoundingClientRect() };
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.seen = true;

      const el = e.target instanceof Element ? e.target : null;
      setHot(el?.closest(HOT) ?? null);
      if (hot) placeGlow();

      if (magnet) {
        const { rect } = magnet;
        const dx = (pointer.x - (rect.left + rect.width / 2)) * MAGNET_STRENGTH;
        const dy = (pointer.y - (rect.top + rect.height / 2)) * MAGNET_STRENGTH;
        magnet.el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }

      const card = el?.closest<HTMLElement>("[data-spotlight]");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${pointer.x - r.left}px`);
        card.style.setProperty("--my", `${pointer.y - r.top}px`);
      }
    };

    // The page can move under a still pointer; check what is under it now.
    const onScroll = () => {
      if (!pointer.seen) return;
      if (magnet) {
        magnet.el.style.translate = "";
        magnet = null;
        hot = null;
      }
      setHot(document.elementFromPoint(pointer.x, pointer.y)?.closest(HOT) ?? null);
    };

    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");
    const onLeave = () => {
      setHot(null);
      pointer.seen = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      onLeave();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      root.classList.remove("cursor-hot", "cursor-label", "cursor-down");
    };
  }, []);

  return (
    <div ref={glowRef} aria-hidden className="cursor-glow">
      <span className="cursor-glow-core" />
      <span className="cursor-glow-ring" />
      <span className="cursor-glow-ring r2" />
      <span ref={tagRef} className="cursor-glow-tag" />
    </div>
  );
}
