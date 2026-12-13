import { site } from "@/content/site";
import { HeroSlides } from "./hero-slides";
import { LocalTime } from "./local-time";
import { TiltFrame } from "./tilt-frame";

/*
 * Hero photo frame. The photos are 1402 × 1122; on large screens the frame has that
 * aspect ratio so nothing is cropped, on smaller screens it is trimmed slightly at the
 * bottom, keeping both faces in view. The photos, their scan transitions and the scan
 * overlay live in <HeroSlides />.
 */
export function HeroScene() {
  return (
    <TiltFrame className="group relative">
      {/* Red light behind the photo (a plain gradient: blur filters are slow without a GPU) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-16 -inset-y-14 -z-10 bg-[radial-gradient(closest-side,rgb(230_0_0/0.22),rgb(230_0_0/0.06)_60%,transparent)]"
      />

      {/* Gradient border */}
      <div className="fx-border rounded-[2rem] p-px shadow-[0_40px_120px_-40px_rgb(0_0_0/0.75)]">
        <div className="scan-frame relative aspect-[4/3] overflow-hidden rounded-[calc(2rem-1px)] bg-sunken lg:aspect-[1402/1122]">
          <HeroSlides />

          {/* Viewfinder corners */}
          <Corner className="top-4 left-4 border-t border-l" />
          <Corner className="top-4 right-4 border-t border-r" />
          <Corner className="right-4 bottom-4 border-r border-b" />

          <p className="pointer-events-none absolute bottom-5 left-5 hidden items-center gap-2 rounded-full border border-white/15 bg-black/60 py-1.5 pr-3.5 pl-3 font-mono text-[11px] tracking-wider text-white/85 uppercase sm:inline-flex md:bottom-7 md:left-7">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-accent" />
              <span className="relative size-1.5 rounded-full bg-accent" />
            </span>
            {site.location} · <LocalTime timeZone={site.timeZone} />
          </p>
        </div>
      </div>
    </TiltFrame>
  );
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`pointer-events-none absolute size-5 border-accent/80 md:size-7 ${className}`} />;
}
