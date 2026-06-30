"use client";

import { useState } from "react";
import { TrendingDown } from "lucide-react";
import { painLogs } from "@/lib/data";
import { useLang } from "@/lib/i18n";

const W = 320;
const H = 150;
const PAD_X = 10;
const PAD_TOP = 14;
const PAD_BOTTOM = 26;

export function PainChart() {
  const { t } = useLang();
  const [active, setActive] = useState<number | null>(null);

  const max = 10;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_TOP - PAD_BOTTOM;

  const pts = painLogs.map((log, i) => {
    const x = PAD_X + (innerW * i) / (painLogs.length - 1);
    const y = PAD_TOP + innerH * (1 - log.score / max);
    return { x, y, log };
  });

  const line = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `M ${pts[0].x},${PAD_TOP + innerH} L ${pts
    .map((p) => `${p.x},${p.y}`)
    .join(" L ")} L ${pts[pts.length - 1].x},${PAD_TOP + innerH} Z`;

  const first = painLogs[0].score;
  const last = painLogs[painLogs.length - 1].score;
  const drop = Math.round(((first - last) / first) * 100);
  const cur = active !== null ? pts[active] : pts[pts.length - 1];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-ink-500">{t("ระดับความปวด", "Pain level")}</p>
          <p className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-ink-900">{last}</span>
            <span className="text-ink-400">/ 10</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-700">
          <TrendingDown className="size-4" />
          {drop}% {t("ดีขึ้น", "better")}
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t("กราฟแนวโน้มความปวด", "Pain trend chart")}>
        <defs>
          <linearGradient id="painArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-brand-500)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--color-brand-500)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* gridlines */}
        {[0, 0.5, 1].map((g) => (
          <line
            key={g}
            x1={PAD_X}
            x2={W - PAD_X}
            y1={PAD_TOP + innerH * g}
            y2={PAD_TOP + innerH * g}
            stroke="var(--color-ink-100)"
            strokeWidth="1"
          />
        ))}

        <path d={area} fill="url(#painArea)" />
        <polyline
          points={line}
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {pts.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={active === i ? 5 : 3.2}
              fill="var(--color-brand-600)"
              className="transition-all"
            />
            {/* generous invisible hit target */}
            <circle
              cx={p.x}
              cy={p.y}
              r={14}
              fill="transparent"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="cursor-pointer"
            />
          </g>
        ))}

        {/* x labels: first & last */}
        <text x={PAD_X} y={H - 8} className="fill-ink-400 text-[9px]">
          {t(painLogs[0].dayTh, painLogs[0].dayEn)}
        </text>
        <text x={W - PAD_X} y={H - 8} textAnchor="end" className="fill-ink-400 text-[9px]">
          {t(painLogs[painLogs.length - 1].dayTh, painLogs[painLogs.length - 1].dayEn)}
        </text>
      </svg>

      <div className="rounded-2xl bg-ink-50 px-4 py-3 text-sm">
        <span className="font-bold text-ink-900">{t(cur.log.dayTh, cur.log.dayEn)}</span>
        <span className="text-ink-400"> · </span>
        <span className="font-semibold text-brand-600">{cur.log.score}/10</span>
        <span className="text-ink-400"> · </span>
        <span className="text-ink-500">{t(cur.log.noteTh, cur.log.noteEn)}</span>
      </div>
    </div>
  );
}
