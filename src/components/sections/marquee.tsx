import { marquee } from "@/content/skills";

export function TechMarquee() {
  const items = [...marquee, ...marquee];

  return (
    <section aria-label="Technologies" className="border-y border-line py-7">
      <div className="mask-fade-x flex overflow-hidden">
        <ul className="flex w-max shrink-0 animate-marquee items-center gap-12 pr-12 hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= marquee.length}
              className="flex items-center gap-12 font-mono text-sm whitespace-nowrap text-subtle"
            >
              {item}
              <span className="size-1 rounded-full bg-line-strong" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
