"use client";

import { Area, AreaChart, Line, ResponsiveContainer, YAxis } from "recharts";
import { smoothWeights } from "@/lib/ai/decision-engine";
import type { WeightEntry } from "@/lib/types";

export function WeightChart({ entries }: { entries: WeightEntry[] }) {
  const smoothed = smoothWeights(entries);
  const data = entries.map((e, i) => ({ date: e.date, raw: e.weightKg, trend: smoothed[i] ?? e.weightKg }));
  const values = data.flatMap((d) => [d.raw, d.trend]);
  const min = Math.min(...values) - 0.5;
  const max = Math.max(...values) + 0.5;

  return (
    <div className="mt-4 h-[140px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
          <defs>
            <linearGradient id="weightTrendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e7a33e" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#e7a33e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis hide domain={[min, max]} />
          <Area
            type="monotone"
            dataKey="raw"
            stroke="#1d2025"
            strokeWidth={1.4}
            fill="none"
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="trend"
            stroke="#e7a33e"
            strokeWidth={2.6}
            fill="url(#weightTrendFill)"
            dot={false}
            activeDot={false}
            animationDuration={900}
          />
          <Line
            type="monotone"
            dataKey="trend"
            stroke="transparent"
            dot={(props) => {
              const { cx, cy, index } = props;
              if (index !== data.length - 1) return <g key={`dot-${index}`} />;
              return <circle key="endpoint" cx={cx} cy={cy} r={4.5} fill="#ffc369" />;
            }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
