"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import photo1 from "@/assets/portraits/team-1-discussing.png";
import photo2 from "@/assets/portraits/team-2-cheering.png";
import photo3 from "@/assets/portraits/team-3-high-five.png";
import { pointerMoved, scrolledRecently, trackPointer } from "@/lib/pointer";
import { cn } from "@/lib/utils";

type Face = { left: number; top: number; width: number; height: number };
type Photo = { src: StaticImageData; alt: string; faces: [Face, Face] };

/*
 * The three hero photos (all 1402 × 1122), in order. Face boxes are percentages of the
 * photo and are where the scan brackets lock on; update them if you change a photo.
 */
const PHOTOS: Photo[] = [
  {
    src: photo1,
    alt: "A woman and a man in a navy suit smiling at a laptop together in a bright office",
    faces: [
      { left: 30.3, top: 19.6, width: 19.3, height: 29.4 },
      { left: 62.1, top: 15.6, width: 22.8, height: 30.7 },
    ],
  },
  {
    src: photo2,
    alt: "The two of them turning to each other and cheering with raised fists in front of the laptop",
    faces: [
      { left: 31.5, top: 18.5, width: 17.5, height: 27.5 },
      { left: 61.5, top: 17.0, width: 21.5, height: 28.5 },
    ],
  },
  {
    src: photo3,
    alt: "The two of them sharing a high five over the laptop",
    faces: [
      { left: 27.5, top: 20.0, width: 16.5, height: 26.5 },
      { left: 65.0, top: 21.5, width: 18.5, height: 27.5 },
    ],
  },
];

/** Match scores shown next to the face labels; fixed, so no numbers change between photos. */
const FACE_MATCH = ["99.1%", "98.7%"];

const SIZES = "(min-width: 1344px) 692px, (min-width: 1024px) 55vw, 92vw";
/** Length of one scan transition; matches the CSS animations in globals.css. */
const TRANSITION_MS = 1200;
/** While hovering: how long each photo stays before the next scan. */
const HOLD_MS = 1900;
/** Hover must last this long before cycling starts, so passing over the photo does nothing. */
const HOVER_INTENT_MS = 250;
/** After the pointer leaves, wait a moment before returning to the first photo. */
const LEAVE_DELAY_MS = 500;
/** The scan overlay stays this long after the photo has gone back to the first one. */
const LINGER_MS = 300;

type Dir = "down" | "up";
type Change = { index: number; dir: Dir; id: number };

/**
 * Hero photos that change with a scan, only while the mouse is moved over them.
 * - At rest (and on touch screens, or with nothing hovered): photo 1.
 * - Hovering: after a short pause the photos cycle 1 → 2 → 3 → 1 …; moving the mouse
 *   off the photo returns to photo 1.
 * - Scrolling never changes the photos. A page scrolling under a still cursor does not
 *   count as hovering (only real mouse movement does), and a scroll pauses any hover
 *   cycle, leaving the current photo where it is. Once the photo is scrolled out of view
 *   it is quietly reset to photo 1, so it is there again when you scroll back up.
 * Each change is a scan: a beam sweeps across and the next photo is revealed behind it
 * through a soft edge, then the face brackets re-lock. Only opacity, transforms and a
 * mask move, and only during a hover, so it stays light without a GPU.
 */
export function HeroSlides() {
  const [shown, setShown] = useState(0);
  const [incoming, setIncoming] = useState<Change | null>(null);
  const [scanning, setScanning] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  // Mirrors of state for use inside event handlers and timers.
  const m = useRef({
    shown: 0,
    busy: false,
    pending: null as { index: number; dir: Dir } | null,
    hovering: false,
    nextId: 1,
    timers: {} as Record<string, number>,
  });

  useEffect(() => {
    const s = m.current;
    const stage = stageRef.current;
    if (!stage) return;

    const later = (name: string, fn: () => void, ms: number) => {
      window.clearTimeout(s.timers[name]);
      s.timers[name] = window.setTimeout(fn, ms);
    };
    const cancel = (name: string) => window.clearTimeout(s.timers[name]);

    const start = (index: number, dir: Dir) => {
      s.busy = true;
      cancel("linger");
      setScanning(true);
      setIncoming({ index, dir, id: s.nextId++ });
      later("finish", () => finish(index), TRANSITION_MS);
    };

    const finish = (index: number) => {
      s.shown = index;
      s.busy = false;
      setShown(index);
      setIncoming(null);
      const next = s.pending;
      s.pending = null;
      if (next && next.index !== index) return start(next.index, next.dir);
      if (s.hovering) later("cycle", cycle, HOLD_MS);
      else later("linger", () => setScanning(false), LINGER_MS);
    };

    /** Ask for a photo; queued if a change is already running. */
    const show = (index: number, dir: Dir) => {
      if (s.busy) {
        s.pending = { index, dir };
        return;
      }
      if (index !== s.shown) start(index, dir);
    };

    const cycle = () => {
      if (s.hovering) show((s.shown + 1) % PHOTOS.length, "down");
    };

    const onEnter = () => {
      if (s.hovering) return;
      s.hovering = true;
      // Back over the photo before it returned to photo 1: carry on cycling instead.
      if (s.pending?.index === 0) s.pending = null;
      cancel("leave");
      cancel("linger");
      setScanning(true);
      if (!s.busy) later("cycle", cycle, HOVER_INTENT_MS);
    };

    const onLeave = () => {
      s.hovering = false;
      cancel("cycle");
      later(
        "leave",
        () => {
          if (s.hovering) return;
          if (s.busy) s.pending = { index: 0, dir: "up" };
          else if (s.shown !== 0) show(0, "up");
          else later("linger", () => setScanning(false), LINGER_MS);
        },
        LEAVE_DELAY_MS,
      );
    };

    /** Hover starts only when the mouse itself moves over the photo, not when the page scrolls under it. */
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !pointerMoved()) return;
      onEnter();
    };

    const onPointerLeave = () => {
      // Scrolled out from under the cursor: handled by onScroll (the photo stays as it is).
      if (!s.hovering || scrolledRecently()) return;
      onLeave();
    };

    /** A scroll pauses the hover cycle; the photo on screen stays (a running change just finishes). */
    const onScroll = () => {
      // Also cancels a pending return to photo 1, so nothing changes while the page moves.
      s.hovering = false;
      s.pending = null;
      cancel("cycle");
      cancel("leave");
      if (!s.busy) later("linger", () => setScanning(false), LINGER_MS);
    };

    /** Out of view: reset to photo 1 without a transition, ready for when it is scrolled back. */
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || (s.shown === 0 && !s.busy)) return;
      Object.values(s.timers).forEach((t) => window.clearTimeout(t));
      s.hovering = false;
      s.pending = null;
      s.busy = false;
      s.shown = 0;
      setIncoming(null);
      setShown(0);
      setScanning(false);
    });

    trackPointer();
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    io.observe(stage);
    return () => {
      Object.values(s.timers).forEach((t) => window.clearTimeout(t));
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const target = incoming?.index ?? shown;
  const faces = PHOTOS[target].faces;
  const scanKey = incoming ? `t${incoming.id}` : `s${shown}`;
  const dir = incoming?.dir ?? "down";

  return (
    <div ref={stageRef} className={cn("scan-stage absolute inset-0", scanning && "is-scanning")}>
      {PHOTOS.map((p, i) => (
        <div
          key={p.src.src}
          className={cn(
            "hero-slide",
            i === shown && "is-shown",
            incoming && i === shown && "is-leaving",
            incoming?.index === i && `is-incoming dir-${incoming.dir}`,
          )}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes={SIZES}
            quality={92}
            placeholder="blur"
            loading="eager"
            {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : { fetchPriority: "low" as const })}
            className="object-cover object-[50%_20%]"
          />
        </div>
      ))}

      {/* Gentle grade so the bright office photos sit in the dark theme */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,rgb(255_120_90/0.12),transparent_45%,rgb(230_0_0/0.1))] opacity-80" />
      <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_140px_rgb(0_0_0/0.4)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/55 via-bg/10 to-transparent" />

      {/* Beam that sweeps across during a change, riding the soft edge of the reveal */}
      {incoming && <div key={incoming.id} aria-hidden className={`slide-beam dir-${incoming.dir}`} />}

      {/* Scan overlay (lines, face brackets, readout) — see "Hero photo scan" in globals.css */}
      <div aria-hidden className="scan-fx pointer-events-none absolute inset-0">
        <div className="scan-lines absolute inset-0" />

        {/* Face brackets in photo coordinates, so they follow the object-cover crop */}
        <div key={scanKey} className="absolute inset-x-0 top-[20%] aspect-[1402/1122] -translate-y-[20%]">
          {faces.map((f, i) => {
            const centre = (f.top + f.height / 2) / 100;
            // Lock on just after the beam passes the face.
            const delay = incoming ? 250 + 1000 * (dir === "down" ? centre : 1 - centre) : 150 + i * 120;
            return (
              <div
                key={i}
                className="scan-target absolute"
                style={
                  {
                    left: `${f.left}%`,
                    top: `${f.top}%`,
                    width: `${f.width}%`,
                    height: `${f.height}%`,
                    "--d": `${Math.round(delay)}ms`,
                  } as CSSProperties
                }
              >
                <span className="scan-corner tl" />
                <span className="scan-corner tr" />
                <span className="scan-corner bl" />
                <span className="scan-corner br" />
                <span className="absolute bottom-full left-0 mb-1.5 flex gap-1.5 font-mono text-[10px] leading-none tracking-[0.14em] whitespace-nowrap uppercase">
                  <span className="bg-accent px-1.5 py-1 font-semibold text-white">Face 0{i + 1}</span>
                  <span className="bg-black/70 px-1.5 py-1 text-white/90">{FACE_MATCH[i]}</span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Readout: "Scanning…" then "2 faces locked" */}
        <div
          key={`hud-${scanKey}`}
          className="absolute top-4 left-10 hidden min-w-48 gap-1.5 rounded-[3px] border border-accent/60 bg-black/70 px-3 py-2 font-mono text-[10.5px] tracking-[0.16em] text-white/90 uppercase sm:grid md:top-5 md:left-12"
        >
          <span className="scan-status grid">
            <span className="scan-status-a flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" /> Scanning…
            </span>
            <span className="scan-status-b flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" /> 2 faces locked
            </span>
          </span>
          <span className="scan-progress block h-[2px] overflow-hidden bg-white/15">
            <span className="block h-full bg-accent" />
          </span>
        </div>
      </div>

      {/* Which photo is showing */}
      <div aria-hidden className="absolute right-10 bottom-6 flex items-center gap-1.5 md:right-12 md:bottom-8">
        {PHOTOS.map((p, i) => (
          <span
            key={p.src.src}
            className={cn(
              "h-[3px] rounded-full transition-[width,background-color] duration-500 ease-out-expo",
              i === target ? "w-8 bg-accent" : "w-4 bg-white/35",
            )}
          />
        ))}
      </div>
    </div>
  );
}
