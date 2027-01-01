"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartLegend, ChartTable, ChartTooltip, plain, ticks, useWidth } from "@/components/ui/chart-parts"

export type ScatterSeries = { label: string; points: { x: number; y: number; label?: string }[] }

export function ScatterChart({
  series,
  xLabel,
  yLabel,
  formatX = plain,
  formatY = plain,
  height = 280,
  className,
  "aria-label": label = `${yLabel} by ${xLabel}`,
  ...props
}: React.ComponentProps<"div"> & {
  series: ScatterSeries[]
  xLabel: string
  yLabel: string
  formatX?: (value: number) => string
  formatY?: (value: number) => string
  height?: number
}) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  // From left to right, so the arrow keys walk along the x scale.
  const points = series.flatMap((s, i) => s.points.map((p) => ({ ...p, series: s.label, color: chartColors[i] }))).sort((a, b) => a.x - b.x)
  const xs = ticks(points.map((p) => p.x), width < 420 ? 3 : 6, false)
  const ys = ticks(points.map((p) => p.y))
  const left = Math.max(...ys.map((n) => formatY(n).length)) * 7 + 14
  const right = width - 16
  const top = 30
  const bottom = height - 48
  const xAt = (n: number) => left + 8 + ((n - xs[0]) / (xs[xs.length - 1] - xs[0])) * (right - left - 8)
  const yAt = (n: number) => bottom - ((n - ys[0]) / (ys[ys.length - 1] - ys[0])) * (bottom - top)
  const point = at === undefined ? undefined : points[at]

  return (
    <div data-slot="scatter-chart" className={cn("grid w-full gap-4", className)} {...props}>
      {series.length > 1 && <ChartLegend items={series} />}
      <div ref={box} className="relative">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          tabIndex={0}
          aria-label={`${label}. Use the left and right arrow keys to read the points.`}
          className="touch-pan-y rounded-lg fill-muted-foreground text-xs tabular-nums focus-visible:outline-2 focus-visible:outline-ring"
          onPointerMove={(e) => {
            const area = e.currentTarget.getBoundingClientRect()
            const far = points.map((p) => Math.hypot(xAt(p.x) - e.clientX + area.left, yAt(p.y) - e.clientY + area.top))
            const near = Math.min(...far)
            setAt(near < 28 ? far.indexOf(near) : undefined)
          }}
          onPointerLeave={() => setAt(undefined)}
          onBlur={() => setAt(undefined)}
          onKeyDown={(e) => {
            const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
            if (!step) return
            e.preventDefault()
            setAt(Math.min(points.length - 1, Math.max(0, (at ?? (step > 0 ? -1 : points.length)) + step)))
          }}
        >
          <text x={0} y={12}>{yLabel}</text>
          <text x={right} y={height - 4} textAnchor="end">{xLabel}</text>
          {ys.map((n) => (
            <g key={n}>
              <line x1={left} x2={right} y1={yAt(n)} y2={yAt(n)} stroke="var(--border)" />
              <text x={left - 10} y={yAt(n) + 4} textAnchor="end">{formatY(n)}</text>
            </g>
          ))}
          {xs.map((n) => <text key={n} x={xAt(n)} y={bottom + 20} textAnchor="middle">{formatX(n)}</text>)}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={xAt(p.x)}
              cy={yAt(p.y)}
              r={i === at ? 8 : 5.5}
              fill={p.color}
              stroke="var(--background)"
              strokeWidth={2}
              className={cn("animate-fade-in transition-[r,opacity] duration-150", at !== undefined && i !== at && "opacity-45")}
            />
          ))}
        </svg>
        {point && (
          <ChartTooltip
            x={xAt(point.x)}
            y={Math.max(0, yAt(point.y) - 40)}
            width={width}
            title={point.label ?? point.series}
            rows={[{ label: xLabel, value: formatX(point.x), color: point.color }, { label: yLabel, value: formatY(point.y), color: point.color }]}
          />
        )}
        <span className="sr-only" aria-live="polite">{point && `${point.label ?? point.series}: ${xLabel} ${formatX(point.x)}, ${yLabel} ${formatY(point.y)}`}</span>
      </div>
      <ChartTable caption={label} head={["Group", xLabel, yLabel]} rows={points.map((p) => [p.label ?? p.series, formatX(p.x), formatY(p.y)])} />
    </div>
  )
}
