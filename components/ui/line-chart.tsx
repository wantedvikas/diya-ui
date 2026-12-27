"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartFrame, ChartLegend, ChartTable, ChartTooltip, plain, ticks, useWidth, type ChartRow, type ChartSeries } from "@/components/ui/chart-parts"

export function LineChart({
  data,
  x,
  series,
  height = 240,
  area = false,
  format = plain,
  className,
  "aria-label": label = "Line chart",
  ...props
}: React.ComponentProps<"div"> & {
  data: ChartRow[]
  x: string
  series: ChartSeries[]
  height?: number
  area?: boolean
  format?: (value: number) => string
}) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  const marks = ticks(data.flatMap((row) => series.map((s) => Number(row[s.key]))))
  const left = Math.max(...marks.map((n) => format(n).length)) * 7 + 14
  const right = width - 12
  const bottom = height - 30
  const xAt = (i: number) => left + 8 + (i / Math.max(1, data.length - 1)) * (right - left - 8)
  const yAt = (n: number) => bottom - ((n - marks[0]) / (marks[marks.length - 1] - marks[0])) * (bottom - 12)
  const row = at === undefined ? undefined : data[at]

  return (
    <div data-slot="line-chart" className={cn("grid w-full gap-4", className)} {...props}>
      {series.length > 1 && <ChartLegend items={series} />}
      <div ref={box} className="relative">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          tabIndex={0}
          aria-label={`${label}. Use the left and right arrow keys to read the points.`}
          className="touch-pan-y rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
          onPointerMove={(e) => {
            const px = e.clientX - e.currentTarget.getBoundingClientRect().left
            const i = Math.round(((px - left - 8) / (right - left - 8)) * (data.length - 1))
            setAt(Math.min(data.length - 1, Math.max(0, i)))
          }}
          onPointerLeave={() => setAt(undefined)}
          onBlur={() => setAt(undefined)}
          onKeyDown={(e) => {
            const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
            if (!step) return
            e.preventDefault()
            setAt(Math.min(data.length - 1, Math.max(0, (at ?? (step > 0 ? -1 : data.length)) + step)))
          }}
        >
          <ChartFrame marks={marks} labels={data.map((r) => String(r[x]))} {...{ xAt, yAt, left, right, bottom, format }} />
          {at !== undefined && <line x1={xAt(at)} x2={xAt(at)} y1={8} y2={bottom} stroke="var(--muted-foreground)" />}
          {series.map((s, i) => {
            const points = data.map((r, n) => `${xAt(n)},${yAt(Number(r[s.key]))}`)
            const end = at ?? data.length - 1
            return (
              <g key={s.key}>
                {area && (
                  <path
                    d={`M${xAt(0)},${yAt(0)}L${points.join("L")}L${xAt(data.length - 1)},${yAt(0)}Z`}
                    fill={chartColors[i]}
                    fillOpacity={0.12}
                    className="animate-fade-in"
                  />
                )}
                <polyline
                  points={points.join(" ")}
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke={chartColors[i]}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-trace"
                />
                <circle cx={xAt(end)} cy={yAt(Number(data[end]?.[s.key]))} r={5} fill={chartColors[i]} stroke="var(--background)" strokeWidth={2} />
              </g>
            )
          })}
        </svg>
        {row && at !== undefined && (
          <ChartTooltip
            x={xAt(at)}
            width={width}
            title={String(row[x])}
            rows={series.map((s, i) => ({ label: s.label, value: format(Number(row[s.key])), color: chartColors[i] }))}
          />
        )}
        <span className="sr-only" aria-live="polite">
          {row && `${row[x]}: ${series.map((s) => `${s.label} ${format(Number(row[s.key]))}`).join(", ")}`}
        </span>
      </div>
      <ChartTable caption={label} head={[x, ...series.map((s) => s.label)]} rows={data.map((r) => [r[x], ...series.map((s) => format(Number(r[s.key])))])} />
    </div>
  )
}
