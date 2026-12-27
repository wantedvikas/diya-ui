"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartFrame, ChartLegend, ChartTable, ChartTooltip, plain, ticks, useWidth, type ChartRow, type ChartSeries } from "@/components/ui/chart-parts"

/** A bar with round corners on the end that shows the value and square ones on the baseline. */
function bar(x: number, from: number, to: number, w: number, round: boolean) {
  const r = round ? Math.min(4, w / 2, Math.abs(from - to)) : 0
  const s = to < from ? 1 : -1
  return `M${x},${from}V${to + r * s}Q${x},${to} ${x + r},${to}H${x + w - r}Q${x + w},${to} ${x + w},${to + r * s}V${from}Z`
}

/** Stacked bars need values of zero or more. */
export function BarChart({
  data,
  x,
  series,
  height = 240,
  stacked = false,
  format = plain,
  className,
  "aria-label": label = "Bar chart",
  ...props
}: React.ComponentProps<"div"> & {
  data: ChartRow[]
  x: string
  series: ChartSeries[]
  height?: number
  stacked?: boolean
  format?: (value: number) => string
}) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  const num = (row: ChartRow, key: string) => Number(row[key])
  const marks = ticks(data.flatMap((row) => (stacked ? [series.reduce((sum, s) => sum + num(row, s.key), 0)] : series.map((s) => num(row, s.key)))))
  const left = Math.max(...marks.map((n) => format(n).length)) * 7 + 14
  const right = width - 4
  const bottom = height - 30
  const band = (right - left) / data.length
  const columns = stacked ? 1 : series.length
  const w = Math.min(24, (band * 0.7 - 2 * (columns - 1)) / columns)
  const xAt = (i: number) => left + band * (i + 0.5)
  const yAt = (n: number) => bottom - ((n - marks[0]) / (marks[marks.length - 1] - marks[0])) * (bottom - 12)
  const row = at === undefined ? undefined : data[at]

  return (
    <div data-slot="bar-chart" className={cn("grid w-full gap-4", className)} {...props}>
      {series.length > 1 && <ChartLegend items={series} />}
      <div ref={box} className="relative" onPointerLeave={() => setAt(undefined)}>
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} role="group" aria-label={label}>
          <ChartFrame marks={marks} labels={data.map((r) => String(r[x]))} {...{ xAt, yAt, left, right, bottom, format }} />
          {data.map((r, i) => {
            let base = 0
            const start = xAt(i) - (w * columns + 2 * (columns - 1)) / 2
            return (
              <g
                key={i}
                tabIndex={0}
                role="img"
                aria-label={`${r[x]}: ${series.map((s) => `${s.label} ${format(num(r, s.key))}`).join(", ")}`}
                onPointerEnter={() => setAt(i)}
                onFocus={() => setAt(i)}
                onBlur={() => setAt(undefined)}
                className={cn("transition-opacity focus-visible:outline-2 focus-visible:outline-ring", at !== undefined && at !== i && "opacity-45")}
              >
                <rect x={left + band * i} y={0} width={band} height={bottom} fill="transparent" />
                <g className="animate-grow" style={{ transformOrigin: `0 ${yAt(0)}px`, animationDelay: `${i * 30}ms` }}>
                  {series.map((s, n) => {
                    const value = num(r, s.key)
                    const from = stacked ? base : 0
                    base = from + value
                    const last = !stacked || !series.slice(n + 1).some((next) => num(r, next.key) > 0)
                    if (!value) return null
                    return (
                      <path
                        key={s.key}
                        d={bar(stacked ? start : start + n * (w + 2), yAt(from) - (stacked && from ? 2 : 0), yAt(from + value), w, last)}
                        fill={chartColors[n]}
                      />
                    )
                  })}
                </g>
              </g>
            )
          })}
        </svg>
        {row && at !== undefined && (
          <ChartTooltip
            x={xAt(at)}
            width={width}
            title={String(row[x])}
            rows={series.map((s, i) => ({ label: s.label, value: format(num(row, s.key)), color: chartColors[i] }))}
          />
        )}
      </div>
      <ChartTable caption={label} head={[x, ...series.map((s) => s.label)]} rows={data.map((r) => [r[x], ...series.map((s) => format(num(r, s.key)))])} />
    </div>
  )
}
