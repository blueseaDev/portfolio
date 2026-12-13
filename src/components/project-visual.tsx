import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * Abstract, theme-aware product illustrations rendered as inline SVG — crisp at any
 * size, no image assets to manage. Swap for real screenshots via next/image if preferred.
 */
export function ProjectVisual({
  project,
  className,
}: {
  project: Pick<Project, "visual" | "color" | "title" | "terminal">;
  className?: string;
}) {
  const c = project.color;
  const Art = art[project.visual];

  return (
    <div
      data-spotlight=""
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-sunken",
        className,
      )}
      style={
        {
          "--c": c,
          backgroundImage: `radial-gradient(120% 90% at 85% 0%, color-mix(in srgb, ${c} 22%, transparent), transparent 60%)`,
        } as CSSProperties
      }
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [background-size:32px_32px]" />
      <svg
        viewBox="0 0 480 300"
        role="img"
        aria-label={`${project.title} interface illustration`}
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.035]"
      >
        <Art c={c} terminal={project.terminal} />
      </svg>
    </div>
  );
}

type ArtProps = { c: string; terminal?: Project["terminal"] };

const panel = "fill-elev stroke-line-strong";
const bar = "fill-fg/10";

function Dashboard({ c }: ArtProps) {
  const pts = [236, 222, 228, 200, 207, 180, 186, 160, 148];
  const xs = pts.map((_, i) => 140 + i * 36.5);
  const line = pts.map((y, i) => `${i ? "L" : "M"}${xs[i]} ${y}`).join(" ");

  return (
    <g>
      <rect x="24" y="24" width="432" height="252" rx="14" className={panel} />
      <g className="fill-fg/15">
        <circle cx="42" cy="41" r="3.5" />
        <circle cx="54" cy="41" r="3.5" />
        <circle cx="66" cy="41" r="3.5" />
      </g>
      <line x1="24" x2="456" y1="58" y2="58" className="stroke-line" />
      <rect x="24.5" y="58.5" width="92" height="217" className="fill-fg/[0.025]" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x="38"
          y={76 + i * 22}
          width={i === 1 ? 54 : 64 - (i % 3) * 8}
          height="7"
          rx="3.5"
          className={i === 1 ? undefined : bar}
          style={i === 1 ? { fill: c } : undefined}
        />
      ))}

      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${132 + i * 108} 74)`}>
          <rect width="96" height="54" rx="9" className="fill-fg/[0.03] stroke-line" />
          <rect x="12" y="13" width="36" height="6" rx="3" className={bar} />
          <rect
            x="12"
            y="28"
            width={i === 0 ? 58 : 46}
            height="12"
            rx="4"
            className={i === 0 ? undefined : "fill-fg/20"}
            style={i === 0 ? { fill: c } : undefined}
          />
        </g>
      ))}

      {[164, 202, 240].map((y) => (
        <line key={y} x1="132" x2="436" y1={y} y2={y} className="stroke-line" strokeDasharray="3 5" />
      ))}
      <path d={`${line} L${xs.at(-1)} 262 L${xs[0]} 262 Z`} style={{ fill: c }} fillOpacity="0.12" />
      <path d={line} fill="none" style={{ stroke: c }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={xs.at(-1)} cy={pts.at(-1)} r="9" style={{ fill: c }} fillOpacity="0.2" />
      <circle cx={xs.at(-1)} cy={pts.at(-1)} r="4" style={{ fill: c }} />
    </g>
  );
}

function Mobile({ c }: ArtProps) {
  return (
    <g>
      {/* Phone */}
      <rect x="172" y="16" width="136" height="268" rx="26" className={panel} />
      <rect x="216" y="27" width="48" height="8" rx="4" className="fill-fg/15" />
      <rect x="188" y="52" width="58" height="6" rx="3" className={bar} />
      <rect x="188" y="64" width="92" height="11" rx="4" className="fill-fg/25" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={186 + i * 16} y="88" width="12" height="4" rx="2" className="fill-fg/10" />
          <circle
            cx={192 + i * 16}
            cy="104"
            r="6"
            className={i === 3 ? undefined : "fill-fg/[0.06]"}
            style={i === 3 ? { fill: c } : undefined}
          />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => {
        const active = i === 1;
        return (
          <g key={i} transform={`translate(186 ${124 + i * 30})`}>
            <rect
              width="108"
              height="23"
              rx="8"
              className={active ? undefined : "fill-fg/[0.03] stroke-line"}
              style={active ? { fill: c, fillOpacity: 0.16, stroke: c } : undefined}
            />
            <rect x="10" y="9" width="28" height="5" rx="2.5" className={active ? undefined : bar} style={active ? { fill: c } : undefined} />
            <rect x="72" y="9" width="26" height="5" rx="2.5" className="fill-fg/10" />
          </g>
        );
      })}
      <rect x="186" y="250" width="108" height="20" rx="10" style={{ fill: c }} />

      {/* Confirmation card */}
      <g transform="translate(34 70)">
        <rect width="118" height="62" rx="12" className={panel} />
        <circle cx="22" cy="31" r="11" style={{ fill: c }} fillOpacity="0.18" />
        <path d="m17 31 3.5 3.5L27 28" fill="none" style={{ stroke: c }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="42" y="22" width="60" height="6" rx="3" className="fill-fg/25" />
        <rect x="42" y="34" width="44" height="5" rx="2.5" className={bar} />
      </g>

      {/* Stats card */}
      <g transform="translate(328 168)">
        <rect width="120" height="74" rx="12" className={panel} />
        <rect x="14" y="14" width="44" height="5" rx="2.5" className={bar} />
        {[22, 30, 18, 36, 28, 42].map((h, i) => (
          <rect
            key={i}
            x={14 + i * 16}
            y={62 - h}
            width="9"
            height={h}
            rx="3"
            className={i === 5 ? undefined : "fill-fg/15"}
            style={i === 5 ? { fill: c } : undefined}
          />
        ))}
      </g>
    </g>
  );
}

function Network({ c }: ArtProps) {
  const nodes: [number, number][] = [
    [70, 70], [150, 112], [118, 200], [222, 64], [246, 160],
    [210, 246], [330, 102], [352, 214], [420, 152], [410, 58],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 6], [4, 6],
    [4, 5], [4, 7], [6, 8], [6, 9], [7, 8], [5, 7], [8, 9],
  ];
  const route = [0, 1, 4, 7, 8];
  const routePath = route.map((n, i) => `${i ? "L" : "M"}${nodes[n][0]} ${nodes[n][1]}`).join(" ");

  return (
    <g>
      {/* Streets */}
      <g className="stroke-fg/[0.06]" strokeWidth="10" fill="none" strokeLinecap="round">
        <path d="M-10 150 C 120 130, 200 190, 490 170" />
        <path d="M180 -10 C 170 100, 280 200, 260 310" />
      </g>
      <g className="stroke-fg/15" strokeWidth="1.25">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      <path d={routePath} fill="none" style={{ stroke: c }} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 7" />
      <path d={routePath} fill="none" style={{ stroke: c }} strokeOpacity="0.25" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {nodes.map(([x, y], i) => {
        const onRoute = route.includes(i);
        return (
          <g key={i}>
            {onRoute && <circle cx={x} cy={y} r="11" style={{ fill: c }} fillOpacity="0.15" />}
            <circle
              cx={x}
              cy={y}
              r={onRoute ? 5 : 4}
              className={onRoute ? undefined : "fill-elev stroke-fg/30"}
              style={onRoute ? { fill: c } : undefined}
              strokeWidth="1.5"
            />
          </g>
        );
      })}
      {/* Vehicle */}
      <circle cx="298" cy="187" r="16" style={{ fill: c }} fillOpacity="0.18" />
      <circle cx="298" cy="187" r="7" className="fill-elev" style={{ stroke: c }} strokeWidth="3" />

      {/* ETA card */}
      <g transform="translate(26 222)">
        <rect width="156" height="56" rx="12" className="fill-elev stroke-line-strong" />
        <rect x="14" y="14" width="42" height="5" rx="2.5" className="fill-fg/10" />
        <rect x="14" y="27" width="70" height="12" rx="4" className="fill-fg/25" />
        <rect x="104" y="20" width="38" height="18" rx="9" style={{ fill: c }} />
      </g>
    </g>
  );
}

function Game({ c }: ArtProps) {
  // Frame times (ms) hovering just under the 16.6 ms budget line.
  const ft = [15.1, 14.6, 15.4, 14.9, 15.8, 15.0, 14.4, 15.2, 14.8, 15.5, 14.7, 15.1, 14.9, 15.3, 14.6, 15.0];
  const fx = (i: number) => 300 + i * 8.6;
  const fy = (ms: number) => 262 - (ms / 20) * 40;
  const graph = ft.map((ms, i) => `${i ? "L" : "M"}${fx(i)} ${fy(ms)}`).join(" ");

  return (
    <g>
      <rect x="24" y="24" width="432" height="252" rx="14" className={panel} />
      {/* Scene: sky glow, mountain layers, ground */}
      <defs>
        <linearGradient id="game-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: c }} stopOpacity="0.28" />
          <stop offset="1" style={{ stopColor: c }} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="25" y="25" width="430" height="170" rx="13" fill="url(#game-sky)" />
      <circle cx="330" cy="92" r="22" style={{ fill: c }} fillOpacity="0.35" />
      <path d="M25 170 L80 118 L120 146 L176 92 L236 150 L280 120 L340 160 L400 108 L455 150 L455 196 L25 196 Z" className="fill-fg/[0.07]" />
      <path d="M25 196 L70 164 L130 186 L200 150 L262 184 L320 162 L380 190 L455 168 L455 210 L25 210 Z" className="fill-fg/[0.11]" />
      {/* Hero silhouette */}
      <g transform="translate(150 150)" className="fill-fg/60">
        <circle cx="0" cy="0" r="7" />
        <path d="M-9 10 h18 l4 30 h-8 l-4 -14 l-4 14 h-8 Z" />
        <path d="M9 14 l30 -16 l2 4 l-28 18 Z" style={{ fill: c }} />
      </g>
      {/* HUD: health and stamina, minimap, crosshair */}
      <rect x="44" y="44" width="110" height="8" rx="4" className="fill-fg/10" />
      <rect x="44" y="44" width="82" height="8" rx="4" style={{ fill: c }} />
      <rect x="44" y="58" width="80" height="5" rx="2.5" className="fill-fg/25" />
      <circle cx="414" cy="64" r="22" className="fill-bg/60 stroke-line-strong" />
      <circle cx="414" cy="64" r="3" style={{ fill: c }} />
      <path d="M404 56 l6 4 m8 10 l6 -4" className="stroke-fg/30" strokeWidth="1.5" />
      <g className="stroke-fg/50" strokeWidth="1.5">
        <line x1="240" x2="240" y1="104" y2="112" />
        <line x1="240" x2="240" y1="124" y2="132" />
        <line x1="226" x2="234" y1="118" y2="118" />
        <line x1="246" x2="254" y1="118" y2="118" />
      </g>
      {/* Frame-time panel */}
      <g className="font-mono" fontSize="10">
        <rect x="286" y="208" width="156" height="58" rx="9" className="fill-bg/80 stroke-line-strong" />
        <text x="298" y="224" className="fill-fg" fontWeight="600">
          60 FPS
        </text>
        <text x="430" y="224" textAnchor="end" className="fill-subtle">
          15.0 ms
        </text>
        <line x1="298" x2="432" y1={fy(16.6)} y2={fy(16.6)} className="stroke-fg/30" strokeDasharray="3 3" />
        <path d={graph} fill="none" style={{ stroke: c }} strokeWidth="1.75" strokeLinejoin="round" />
      </g>
      {/* Objective chip */}
      <g transform="translate(44 226)">
        <rect width="128" height="30" rx="7" className="fill-bg/70 stroke-line" />
        <rect x="10" y="11" width="8" height="8" rx="2" style={{ fill: c }} />
        <rect x="26" y="9" width="70" height="5" rx="2.5" className="fill-fg/30" />
        <rect x="26" y="18" width="48" height="4" rx="2" className="fill-fg/15" />
      </g>
    </g>
  );
}

function Hex({ c }: ArtProps) {
  const r = 21;
  const w = Math.sqrt(3) * r;
  const hexPath = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 180) * (60 * k - 30);
      return `${k ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ") + " Z";
  const center = (col: number, row: number) => [70 + col * w + (row % 2) * (w / 2), 56 + row * r * 1.5] as const;

  // Movement range around the unit, and the planned enemy move.
  const unit = [3, 3] as const;
  const range = new Set(["2,2", "3,2", "4,3", "2,3", "2,4", "3,4", "3,1", "4,2", "1,3", "4,4", "2,5", "3,5"]);
  const enemy = [7, 2] as const;
  const plan = [[7, 2], [6, 2], [5, 3]] as const;
  const [ux, uy] = center(...unit);
  const [ex, ey] = center(...enemy);
  const planPath = plan.map(([col, row], i) => {
    const [x, y] = center(col, row);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <g>
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 9 }, (_, col) => {
          const [x, y] = center(col, row);
          const inRange = range.has(`${col},${row}`);
          return (
            <path
              key={`${col}-${row}`}
              d={hexPath(x, y)}
              className={inRange ? undefined : "fill-fg/[0.03] stroke-fg/10"}
              style={inRange ? { fill: c, fillOpacity: 0.16, stroke: c, strokeOpacity: 0.55 } : undefined}
              strokeWidth="1"
            />
          );
        }),
      )}
      {/* Enemy intent: dashed path ending in an attack marker */}
      <path d={planPath} fill="none" className="stroke-fg/60" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
      <circle cx={center(5, 3)[0]} cy={center(5, 3)[1]} r="6" fill="none" className="stroke-fg/60" strokeWidth="2" />
      {/* Units */}
      <circle cx={ux} cy={uy} r="13" style={{ fill: c }} fillOpacity="0.25" />
      <circle cx={ux} cy={uy} r="8" style={{ fill: c }} />
      <path d={`M${ex - 8} ${ey - 8} l16 16 m0 -16 l-16 16`} className="stroke-fg/70" strokeWidth="2.5" strokeLinecap="round" />
      {/* AI panel */}
      <g transform="translate(334 206)" className="font-mono" fontSize="9.5">
        <rect width="124" height="70" rx="10" className={panel} />
        <text x="12" y="20" className="fill-subtle">ENEMY INTENT</text>
        <text x="12" y="38" className="fill-fg" fontWeight="600">Flank · 0.82</text>
        <rect x="12" y="48" width="100" height="5" rx="2.5" className="fill-fg/10" />
        <rect x="12" y="48" width="82" height="5" rx="2.5" style={{ fill: c }} />
      </g>
    </g>
  );
}

function Terminal({ c, terminal }: ArtProps) {
  const t = terminal ?? { title: "~ — zsh", command: "make deploy", rows: [] };
  const rows = t.rows;

  return (
    <g className="font-mono" fontSize="11.5">
      <rect x="40" y="30" width="400" height="240" rx="14" className={panel} />
      <g className="fill-fg/15">
        <circle cx="58" cy="47" r="3.5" />
        <circle cx="70" cy="47" r="3.5" />
        <circle cx="82" cy="47" r="3.5" />
      </g>
      <text x="240" y="51" textAnchor="middle" className="fill-subtle" fontSize="10">
        {t.title}
      </text>
      <line x1="40" x2="440" y1="64" y2="64" className="stroke-line" />

      <text x="62" y="96" className="fill-fg">
        <tspan style={{ fill: c }}>$</tspan> {t.command}
      </text>
      {rows.map((r, i) => (
        <text key={r.key} x="62" y={128 + i * 24} className="fill-muted">
          <tspan style={{ fill: c }}>{r.mark}</tspan>
          <tspan x="82" className="fill-fg">{r.key}</tspan>
          <tspan x="152">{r.value}</tspan>
          {r.meta && (
            <tspan x="418" textAnchor="end" className="fill-subtle">
              {r.meta}
            </tspan>
          )}
        </text>
      ))}
      <text x="62" y="256" className="fill-fg">
        <tspan style={{ fill: c }}>$</tspan>
      </text>
      <rect x="76" y="246" width="7" height="13" style={{ fill: c }} className="animate-blink" />
    </g>
  );
}

function Store({ c }: ArtProps) {
  return (
    <g>
      <rect x="24" y="24" width="432" height="252" rx="14" className={panel} />
      <g className="fill-fg/15">
        <circle cx="42" cy="41" r="3.5" />
        <circle cx="54" cy="41" r="3.5" />
        <circle cx="66" cy="41" r="3.5" />
      </g>
      {/* Search field */}
      <rect x="150" y="33" width="180" height="16" rx="8" className="fill-fg/[0.05] stroke-line" />
      <circle cx="162" cy="41" r="3.5" fill="none" className="stroke-fg/40" strokeWidth="1.5" />
      <rect x="172" y="39" width="60" height="4" rx="2" className={bar} />
      <line x1="24" x2="456" y1="58" y2="58" className="stroke-line" />

      {/* Product grid */}
      {Array.from({ length: 6 }, (_, i) => {
        const x = 40 + (i % 3) * 96;
        const y = 72 + Math.floor(i / 3) * 100;
        const hot = i === 1;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect
              width="84"
              height="90"
              rx="9"
              className={hot ? undefined : "fill-fg/[0.03] stroke-line"}
              style={hot ? { fill: c, fillOpacity: 0.1, stroke: c } : undefined}
            />
            <rect x="8" y="8" width="68" height="44" rx="6" className="fill-fg/[0.06]" />
            {i % 2 ? (
              <circle cx="42" cy="30" r="13" className={hot ? undefined : "fill-fg/15"} style={hot ? { fill: c, fillOpacity: 0.6 } : undefined} />
            ) : (
              <rect x="28" y="18" width="28" height="26" rx="5" className="fill-fg/15" />
            )}
            <rect x="8" y="60" width="50" height="5" rx="2.5" className="fill-fg/25" />
            <rect x="8" y="72" width="26" height="6" rx="3" className={hot ? undefined : bar} style={hot ? { fill: c } : undefined} />
            {hot && <rect x="52" y="68" width="24" height="14" rx="7" style={{ fill: c }} />}
          </g>
        );
      })}

      {/* Cart */}
      <g transform="translate(336 72)">
        <rect width="106" height="190" rx="10" className="fill-fg/[0.03] stroke-line" />
        <rect x="12" y="14" width="40" height="6" rx="3" className="fill-fg/25" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(12 ${34 + i * 34})`}>
            <rect width="22" height="22" rx="5" className="fill-fg/10" />
            <rect x="30" y="4" width="44" height="5" rx="2.5" className={bar} />
            <rect x="30" y="13" width="26" height="5" rx="2.5" className="fill-fg/20" />
          </g>
        ))}
        <line x1="12" x2="94" y1="140" y2="140" className="stroke-line" />
        <rect x="12" y="148" width="30" height="6" rx="3" className={bar} />
        <rect x="62" y="147" width="32" height="8" rx="3" className="fill-fg/30" />
        <rect x="12" y="164" width="82" height="16" rx="8" style={{ fill: c }} />
      </g>
    </g>
  );
}

function Phones({ c }: ArtProps) {
  const pulse = "M0 30 L18 30 L24 18 L30 42 L36 8 L42 36 L48 30 L80 30";
  return (
    <g>
      {/* Left phone: notch */}
      <g transform="translate(110 22) rotate(-6 68 128)">
        <rect width="136" height="256" rx="24" className={panel} />
        <rect x="48" y="10" width="40" height="9" rx="4.5" className="fill-fg/15" />
        <rect x="16" y="36" width="52" height="6" rx="3" className={bar} />
        <rect x="16" y="48" width="80" height="12" rx="4" className="fill-fg/25" />
        <g transform="translate(16 76)">
          <rect width="104" height="70" rx="12" style={{ fill: c, fillOpacity: 0.12, stroke: c, strokeOpacity: 0.5 }} />
          <path d={pulse} transform="translate(12 6)" fill="none" style={{ stroke: c }} strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round" />
          <rect x="12" y="52" width="30" height="6" rx="3" style={{ fill: c }} />
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(16 ${160 + i * 26})`}>
            <circle cx="8" cy="8" r="8" className="fill-fg/10" />
            <rect x="24" y="2" width="50" height="5" rx="2.5" className="fill-fg/20" />
            <rect x="24" y="10" width="32" height="4" rx="2" className={bar} />
          </g>
        ))}
      </g>
      {/* Right phone: punch-hole camera */}
      <g transform="translate(236 30) rotate(5 68 128)">
        <rect width="136" height="256" rx="20" className={panel} />
        <circle cx="68" cy="15" r="4" className="fill-fg/20" />
        <rect x="16" y="34" width="60" height="6" rx="3" className={bar} />
        <g transform="translate(16 52)">
          <rect width="104" height="58" rx="10" className="fill-fg/[0.04] stroke-line" />
          <circle cx="20" cy="29" r="11" style={{ fill: c }} fillOpacity="0.2" />
          <path d="m15 29 3.5 3.5L25 26" fill="none" style={{ stroke: c }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="40" y="20" width="52" height="6" rx="3" className="fill-fg/25" />
          <rect x="40" y="32" width="36" height="5" rx="2.5" className={bar} />
        </g>
        {[38, 52, 30, 60, 44, 66, 50].map((h, i) => (
          <rect
            key={i}
            x={20 + i * 14}
            y={200 - h}
            width="8"
            height={h}
            rx="3"
            className={i === 5 ? undefined : "fill-fg/15"}
            style={i === 5 ? { fill: c } : undefined}
          />
        ))}
        <rect x="16" y="214" width="104" height="22" rx="11" style={{ fill: c }} />
      </g>
    </g>
  );
}

function Chart({ c }: ArtProps) {
  const hist = [196, 182, 190, 170, 178, 160, 168, 150];
  const fore = [150, 142, 136, 140, 126, 118];
  const hx = (i: number) => 64 + i * 26;
  const fx = (i: number) => hx(7) + i * 26;
  const histPath = hist.map((y, i) => `${i ? "L" : "M"}${hx(i)} ${y}`).join(" ");
  const forePath = fore.map((y, i) => `${i ? "L" : "M"}${fx(i)} ${y}`).join(" ");
  const band =
    fore.map((y, i) => `${i ? "L" : "M"}${fx(i)} ${y - 6 - i * 4}`).join(" ") +
    " " +
    [...fore].reverse().map((y, j) => `L${fx(fore.length - 1 - j)} ${y + 6 + (fore.length - 1 - j) * 4}`).join(" ") +
    " Z";

  return (
    <g>
      <rect x="24" y="24" width="432" height="252" rx="14" className={panel} />
      <rect x="44" y="42" width="70" height="6" rx="3" className="fill-fg/25" />
      <rect x="44" y="54" width="44" height="5" rx="2.5" className={bar} />
      {/* Legend */}
      <g transform="translate(300 40)">
        <rect width="136" height="26" rx="7" className="fill-fg/[0.04] stroke-line" />
        <line x1="12" x2="28" y1="13" y2="13" className="stroke-fg/40" strokeWidth="2" />
        <rect x="34" y="10" width="28" height="5" rx="2.5" className={bar} />
        <line x1="74" x2="90" y1="13" y2="13" style={{ stroke: c }} strokeWidth="2" strokeDasharray="3 3" />
        <rect x="96" y="10" width="28" height="5" rx="2.5" className={bar} />
      </g>
      {/* Grid */}
      {[100, 140, 180, 220].map((y) => (
        <line key={y} x1="56" x2="436" y1={y} y2={y} className="stroke-line" strokeDasharray="3 5" />
      ))}
      {/* Today divider */}
      <line x1={hx(7)} x2={hx(7)} y1="84" y2="232" className="stroke-fg/25" />
      <rect x={hx(7) - 18} y="76" width="36" height="12" rx="6" className="fill-fg/10" />
      <path d={band} style={{ fill: c }} fillOpacity="0.14" />
      <path d={histPath} fill="none" className="stroke-fg/50" strokeWidth="2.25" strokeLinejoin="round" />
      <path d={forePath} fill="none" style={{ stroke: c }} strokeWidth="2.5" strokeDasharray="5 4" strokeLinejoin="round" />
      <circle cx={fx(5)} cy={fore[5]} r="8" style={{ fill: c }} fillOpacity="0.2" />
      <circle cx={fx(5)} cy={fore[5]} r="3.5" style={{ fill: c }} />
      {/* Bars along the bottom */}
      {Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          x={64 + i * 28}
          y={262 - (8 + ((i * 7) % 18))}
          width="14"
          height={8 + ((i * 7) % 18)}
          rx="2"
          className={i > 6 ? undefined : "fill-fg/15"}
          style={i > 6 ? { fill: c, fillOpacity: 0.55 } : undefined}
        />
      ))}
    </g>
  );
}

function Components({ c }: ArtProps) {
  return (
    <g>
      {/* Buttons */}
      <g transform="translate(36 36)">
        <rect width="196" height="104" rx="12" className={panel} />
        <rect x="16" y="16" width="50" height="5" rx="2.5" className={bar} />
        <rect x="16" y="34" width="76" height="24" rx="6" style={{ fill: c }} />
        <rect x="30" y="44" width="48" height="5" rx="2.5" className="fill-white/80" />
        <rect x="102" y="34" width="78" height="24" rx="6" fill="none" style={{ stroke: c }} strokeWidth="1.5" />
        <rect x="118" y="44" width="46" height="5" rx="2.5" style={{ fill: c }} />
        <rect x="16" y="68" width="164" height="22" rx="6" className="fill-fg/[0.04] stroke-line-strong" />
        <rect x="26" y="77" width="56" height="5" rx="2.5" className="fill-fg/20" />
      </g>
      {/* Toggles, checkbox, slider */}
      <g transform="translate(248 36)">
        <rect width="196" height="104" rx="12" className={panel} />
        <rect x="16" y="18" width="36" height="20" rx="10" style={{ fill: c }} />
        <circle cx="42" cy="28" r="7" className="fill-white" />
        <rect x="62" y="18" width="36" height="20" rx="10" className="fill-fg/15" />
        <circle cx="72" cy="28" r="7" className="fill-fg/50" />
        <rect x="116" y="18" width="20" height="20" rx="5" style={{ fill: c }} />
        <path d="m121 28 3.5 3.5L131 25" fill="none" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="146" y="18" width="20" height="20" rx="5" fill="none" className="stroke-fg/30" strokeWidth="1.5" />
        <rect x="16" y="66" width="164" height="4" rx="2" className="fill-fg/15" />
        <rect x="16" y="66" width="104" height="4" rx="2" style={{ fill: c }} />
        <circle cx="120" cy="68" r="8" className="fill-white" style={{ stroke: c }} strokeWidth="2" />
      </g>
      {/* Colour tokens */}
      <g transform="translate(36 156)">
        <rect width="250" height="108" rx="12" className={panel} />
        <rect x="16" y="16" width="56" height="5" rx="2.5" className={bar} />
        {[1, 0.75, 0.5, 0.3, 0.15].map((o, i) => (
          <g key={o} transform={`translate(${16 + i * 44} 34)`}>
            <rect width="36" height="36" rx="8" style={{ fill: c, fillOpacity: o }} />
            <rect x="2" y="46" width="28" height="4" rx="2" className={bar} />
          </g>
        ))}
        <rect x="16" y="92" width="80" height="4" rx="2" className="fill-fg/10" />
      </g>
      {/* Type specimen */}
      <g transform="translate(300 156)">
        <rect width="144" height="108" rx="12" className={panel} />
        <text x="18" y="66" className="fill-fg" fontSize="44" fontWeight="700" letterSpacing="-2">
          Aa
        </text>
        <rect x="88" y="38" width="40" height="5" rx="2.5" className="fill-fg/25" />
        <rect x="88" y="50" width="30" height="5" rx="2.5" className={bar} />
        <rect x="18" y="82" width="108" height="5" rx="2.5" className={bar} />
        <rect x="18" y="92" width="70" height="5" rx="2.5" style={{ fill: c }} fillOpacity="0.7" />
      </g>
    </g>
  );
}

function Timeline({ c }: ArtProps) {
  const clips: [number, number, number][] = [
    [0, 0, 92], [0, 98, 120], [0, 224, 70], [0, 300, 92],
    [1, 20, 150], [1, 180, 130],
    [2, 0, 60], [2, 70, 210],
  ];
  return (
    <g>
      <rect x="24" y="24" width="432" height="252" rx="14" className={panel} />
      {/* Viewer */}
      <rect x="40" y="38" width="300" height="140" rx="8" className="fill-fg/[0.05]" />
      <path d="M40 150 L100 104 L140 128 L196 82 L250 132 L290 110 L340 140 L340 178 L40 178 Z" className="fill-fg/[0.08]" />
      <circle cx="190" cy="108" r="18" className="fill-bg/70" />
      <path d="M184 99 L199 108 L184 117 Z" style={{ fill: c }} />
      {/* Frame comment pinned on the image */}
      <circle cx="262" cy="74" r="9" style={{ fill: c }} />
      <rect x="276" y="64" width="54" height="20" rx="6" className="fill-bg/80 stroke-line-strong" />
      <rect x="284" y="72" width="36" height="4" rx="2" className="fill-fg/40" />
      {/* Comments panel */}
      <g transform="translate(352 38)">
        <rect width="88" height="140" rx="8" className="fill-fg/[0.03] stroke-line" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(10 ${12 + i * 42})`}>
            <circle cx="6" cy="6" r="6" style={i === 0 ? { fill: c } : undefined} className={i === 0 ? undefined : "fill-fg/20"} />
            <rect x="18" y="3" width="44" height="5" rx="2.5" className="fill-fg/25" />
            <rect x="0" y="18" width="66" height="4" rx="2" className={bar} />
            <rect x="0" y="26" width="48" height="4" rx="2" className={bar} />
          </g>
        ))}
      </g>
      {/* Ruler, markers and tracks */}
      <line x1="40" x2="440" y1="194" y2="194" className="stroke-line" />
      {Array.from({ length: 21 }, (_, i) => (
        <line key={i} x1={40 + i * 20} x2={40 + i * 20} y1="194" y2={i % 5 ? 198 : 202} className="stroke-fg/25" />
      ))}
      {[118, 236, 330].map((x) => (
        <path key={x} d={`M${x - 5} 184 h10 v6 l-5 4 l-5 -4 Z`} style={{ fill: c }} />
      ))}
      {clips.map(([row, x, w], i) => (
        <rect
          key={i}
          x={40 + x}
          y={210 + row * 20}
          width={w}
          height="14"
          rx="3"
          className={row === 1 ? undefined : "fill-fg/[0.12]"}
          style={row === 1 ? { fill: c, fillOpacity: 0.35 } : undefined}
        />
      ))}
      <line x1="236" x2="236" y1="186" y2="266" style={{ stroke: c }} strokeWidth="2" />
    </g>
  );
}

const art = {
  store: Store,
  phones: Phones,
  chart: Chart,
  components: Components,
  timeline: Timeline,
  game: Game,
  hex: Hex,
  dashboard: Dashboard,
  mobile: Mobile,
  network: Network,
  terminal: Terminal,
} satisfies Record<Project["visual"], (p: ArtProps) => ReactNode>;
