"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartLegend, plain } from "@/components/ui/chart-parts"

export function PieChart({
  data,
  format = plain,
  size = 200,
  className,
  children,
  "aria-label": label = "Pie chart",
  ...props
}: React.ComponentProps<"div"> & {
  data: { label: string; value: number }[]
  format?: (value: number) => string
  size?: number
}) {
  const [at, setAt] = React.useState<number>()
  const parts = data.slice(0, chartColors.length)
  const total = parts.reduce((sum, d) => sum + d.value, 0) || 1
  const percent = (n: number) => `${Math.round((n / total) * 100)}%`
  let done = 0

  return (
    <div data-slot="pie-chart" className={cn("flex flex-wrap items-center gap-8", className)} {...props}>
      <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" role="img" aria-label={`${label}: ${parts.map((d) => `${d.label} ${percent(d.value)}`).join(", ")}`} className="absolute inset-0 -rotate-90">
          {parts.map((d, i) => {
            const start = (done / total) * 100
            const length = (d.value / total) * 100
            done += d.value
            // A 2px gap in the surface colour keeps touching parts apart.
            const gap = parts.length > 1 ? 0.9 : 0
            return (
              <circle
                key={d.label}
                cx={50}
                cy={50}
                r={42}
                pathLength={100}
                fill="none"
                stroke={chartColors[i]}
                strokeWidth={at === i ? 15 : 12}
                strokeDasharray={`${Math.max(0.2, length - gap)} 100`}
                strokeDashoffset={-start}
                onPointerEnter={() => setAt(i)}
                onPointerLeave={() => setAt(undefined)}
                className="animate-fade-in transition-[stroke-width]"
              />
            )
          })}
        </svg>
        <div className="pointer-events-none grid size-[58%] place-items-center rounded-full text-center">
          {at === undefined ? children : (
            <span className="grid">
              <span className="text-lg leading-tight font-semibold tabular-nums">{format(parts[at].value)}</span>
              <span className="text-xs text-muted-foreground">{parts[at].label}</span>
            </span>
          )}
        </div>
      </div>
      <div className="[&_ul]:grid">
        <ChartLegend items={parts.map((d) => ({ label: d.label, value: percent(d.value) }))} />
      </div>
    </div>
  )
}
