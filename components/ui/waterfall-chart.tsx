"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartFrame, ChartTable, ChartTooltip, plain, ticks, useWidth } from "@/components/ui/chart-parts"

export function WaterfallChart({
  data,
  format = plain,
  height = 260,
  className,
  "aria-label": label = "Waterfall chart",
  ...props
}: React.ComponentProps<"div"> & { data: { label: string; value?: number; total?: boolean }[]; format?: (value: number) => string; height?: number }) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  let sum = 0
  const bars = data.map(({ label: name, value = 0, total }) => {
    const from = total ? 0 : sum
    if (!total) sum += value
    return { name, from, to: sum, total, color: total ? "var(--primary)" : value < 0 ? "var(--destructive)" : "var(--success)" }
  })
  const marks = ticks(bars.flatMap((b) => [b.from, b.to]))
  const left = Math.max(...marks.map((n) => format(n).length)) * 7 + 14
  const right = width - 4
  const bottom = height - 30
  const band = (right - left) / data.length
  const w = Math.min(44, band * 0.66)
  const xAt = (i: number) => left + band * (i + 0.5)
  const yAt = (n: number) => bottom - ((n - marks[0]) / (marks[marks.length - 1] - marks[0])) * (bottom - 12)
  const change = (b: (typeof bars)[number]) => `${b.total || b.to < b.from ? "" : "+"}${format(b.total ? b.to : b.to - b.from)}`
  const over = at === undefined ? undefined : bars[at]

  return (
    <div data-slot="waterfall-chart" className={cn("w-full", className)} {...props}>
      <div ref={box} className="relative" onPointerLeave={() => setAt(undefined)}>
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} role="group" aria-label={label}>
          <ChartFrame marks={marks} labels={data.map((d) => d.label)} {...{ xAt, yAt, left, right, bottom, format }} />
          {bars.map((b, i) => (
            <g
              key={i}
              tabIndex={0}
              role="img"
              aria-label={`${b.name}: ${change(b)}`}
              onPointerEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              onBlur={() => setAt(undefined)}
              className={cn("transition-opacity focus-visible:outline-2 focus-visible:outline-ring", at !== undefined && at !== i && "opacity-45")}
            >
              <rect x={left + band * i} y={0} width={band} height={bottom} fill="transparent" />
              <rect
                x={xAt(i) - w / 2}
                y={Math.min(yAt(b.from), yAt(b.to))}
                width={w}
                height={Math.max(2, Math.abs(yAt(b.from) - yAt(b.to)))}
                rx={4}
                fill={b.color}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 70}ms` }}
              />
              {i < bars.length - 1 && <line x1={xAt(i) + w / 2} x2={xAt(i + 1) - w / 2} y1={yAt(b.to)} y2={yAt(b.to)} stroke="var(--muted-foreground)" strokeDasharray="2 3" />}
            </g>
          ))}
        </svg>
        {over && at !== undefined && (
          <ChartTooltip
            x={xAt(at)}
            width={width}
            title={over.name}
            rows={[{ label: over.total ? "Total" : "Change", value: change(over), color: over.color }, ...(over.total ? [] : [{ label: "So far", value: format(over.to), color: "var(--primary)" }])]}
          />
        )}
      </div>
      <ChartTable caption={label} head={["Step", "Change", "So far"]} rows={bars.map((b) => [b.name, change(b), format(b.to)])} />
    </div>
  )
}
