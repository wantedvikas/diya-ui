"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartLegend, ChartTable, ChartTooltip } from "@/components/ui/chart-parts"

const W = 340
const H = 270
const R = 96

export function RadarChart({
  axes,
  series,
  max = 100,
  className,
  "aria-label": label = "Radar chart",
  ...props
}: React.ComponentProps<"div"> & {
  axes: string[]
  series: { label: string; values: number[] }[]
  max?: number
}) {
  const [at, setAt] = React.useState<number>()
  const point = (i: number, part: number) => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2
    return [W / 2 + Math.cos(a) * R * part, H / 2 + Math.sin(a) * R * part] as const
  }
  const shape = (parts: number[]) => parts.map((p, i) => point(i, p).join(",")).join(" ")

  return (
    <div data-slot="radar-chart" className={cn("grid w-fit max-w-full justify-items-center gap-3", className)} {...props}>
      <div className="relative" style={{ width: W }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} onPointerLeave={() => setAt(undefined)}>
          {[0.25, 0.5, 0.75, 1].map((p) => (
            <polygon key={p} points={shape(axes.map(() => p))} fill="none" stroke="var(--border)" />
          ))}
          {axes.map((axis, i) => {
            const [x, y] = point(i, 1)
            const [tx, ty] = point(i, 1.17)
            return (
              <g key={axis}>
                <line x1={W / 2} y1={H / 2} x2={x} y2={y} stroke={at === i ? "var(--muted-foreground)" : "var(--border)"} />
                <text x={tx} y={ty + 4} textAnchor={Math.abs(tx - W / 2) < 8 ? "middle" : tx > W / 2 ? "start" : "end"} className="fill-muted-foreground text-xs">
                  {axis}
                </text>
              </g>
            )
          })}
          {series.map((s, n) => (
            <g key={s.label} className="animate-spring-in" style={{ transformOrigin: "center" }}>
              <polygon points={shape(s.values.map((v) => v / max))} fill={chartColors[n]} fillOpacity={0.12} stroke={chartColors[n]} strokeWidth={2} strokeLinejoin="round" />
              {s.values.map((v, i) => {
                const [cx, cy] = point(i, v / max)
                return <circle key={i} cx={cx} cy={cy} r={4} fill={chartColors[n]} stroke="var(--background)" strokeWidth={2} />
              })}
            </g>
          ))}
          {axes.map((axis, i) => {
            const [x, y] = point(i, 1.1)
            return <line key={axis} x1={W / 2} y1={H / 2} x2={x} y2={y} stroke="transparent" strokeWidth={44} onPointerEnter={() => setAt(i)} />
          })}
        </svg>
        {at !== undefined && (
          <ChartTooltip
            x={point(at, 0.6)[0]}
            y={point(at, 0.6)[1]}
            width={W}
            title={axes[at]}
            rows={series.map((s, n) => ({ label: s.label, value: String(s.values[at]), color: chartColors[n] }))}
          />
        )}
      </div>
      {series.length > 1 && <ChartLegend items={series} />}
      <ChartTable caption={label} head={["Axis", ...series.map((s) => s.label)]} rows={axes.map((a, i) => [a, ...series.map((s) => s.values[i])])} />
    </div>
  )
}
