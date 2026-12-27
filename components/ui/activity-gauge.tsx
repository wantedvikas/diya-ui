"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartLegend } from "@/components/ui/chart-parts"

export function ActivityGauge({
  rings,
  size = 200,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { rings: { label: string; value: number; max?: number }[]; size?: number }) {
  const shown = rings.slice(0, chartColors.length)
  const percent = (r: (typeof rings)[number]) => Math.min(100, Math.max(0, (r.value / (r.max ?? 100)) * 100))
  return (
    <div data-slot="activity-gauge" className={cn("flex flex-wrap items-center gap-8", className)} {...props}>
      <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90">
          {shown.map((ring, i) => (
            <g key={ring.label} fill="none" strokeWidth={5} strokeLinecap="round">
              <circle cx={50} cy={50} r={46 - i * 8} stroke="var(--well)" />
              {ring.value > 0 && (
                <circle
                  cx={50}
                  cy={50}
                  r={46 - i * 8}
                  pathLength={100}
                  stroke={chartColors[i]}
                  strokeDasharray={`${percent(ring)} 200`}
                  className="animate-fade-in transition-[stroke-dasharray] duration-700"
                />
              )}
            </g>
          ))}
        </svg>
        <div className="relative text-center">{children}</div>
      </div>
      <div className="[&_ul]:grid">
        <ChartLegend items={shown.map((r) => ({ label: r.label, value: `${Math.round(percent(r))}%` }))} />
      </div>
    </div>
  )
}
