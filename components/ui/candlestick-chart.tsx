"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartFrame, ChartTable, ChartTooltip, plain, ticks, useWidth } from "@/components/ui/chart-parts"

export type Candle = { label: string; open: number; high: number; low: number; close: number }
const parts = ["open", "high", "low", "close"] as const

export function CandlestickChart({
  data,
  format = plain,
  height = 260,
  className,
  "aria-label": label = "Price",
  ...props
}: React.ComponentProps<"div"> & { data: Candle[]; format?: (value: number) => string; height?: number }) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  const marks = ticks(data.flatMap((d) => [d.low, d.high]), 4, false)
  const left = Math.max(...marks.map((n) => format(n).length)) * 7 + 14
  const right = width - 4
  const bottom = height - 30
  const band = (right - left) / data.length
  const w = Math.max(3, Math.min(16, band * 0.62))
  const xAt = (i: number) => left + band * (i + 0.5)
  const yAt = (n: number) => bottom - ((n - marks[0]) / (marks[marks.length - 1] - marks[0])) * (bottom - 12)
  const candle = at === undefined ? undefined : data[at]
  const color = (d: Candle) => (d.close >= d.open ? "var(--success)" : "var(--destructive)")

  return (
    <div data-slot="candlestick-chart" className={cn("w-full", className)} {...props}>
      <div ref={box} className="relative">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          tabIndex={0}
          aria-label={`${label}. Use the left and right arrow keys to read the candles.`}
          className="touch-pan-y rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
          onPointerMove={(e) => {
            const i = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - left) / band)
            setAt(data[i] && i)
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
          <ChartFrame marks={marks} labels={data.map((d) => d.label)} {...{ xAt, yAt, left, right, bottom, format }} />
          {data.map((d, i) => {
            const top = yAt(Math.max(d.open, d.close))
            const rise = d.close >= d.open
            return (
              <g key={i} stroke={color(d)} strokeWidth={1.5} className={cn("animate-fade-in transition-opacity", at !== undefined && at !== i && "opacity-45")} style={{ animationDelay: `${i * 15}ms` }}>
                <line x1={xAt(i)} x2={xAt(i)} y1={yAt(d.high)} y2={yAt(d.low)} />
                {/* Hollow and filled, so up and down do not depend on colour alone. */}
                <rect x={xAt(i) - w / 2} y={top} width={w} height={Math.max(1.5, yAt(Math.min(d.open, d.close)) - top)} rx={2} fill={rise ? "var(--background)" : color(d)} />
              </g>
            )
          })}
        </svg>
        {candle && at !== undefined && (
          <ChartTooltip x={xAt(at)} width={width} title={candle.label} rows={parts.map((key) => ({ label: key[0].toUpperCase() + key.slice(1), value: format(candle[key]), color: color(candle) }))} />
        )}
        <span className="sr-only" aria-live="polite">{candle && `${candle.label}: ${parts.map((key) => `${key} ${format(candle[key])}`).join(", ")}`}</span>
      </div>
      <ChartTable caption={label} head={["Time", "Open", "High", "Low", "Close"]} rows={data.map((d) => [d.label, ...parts.map((key) => format(d[key]))])} />
    </div>
  )
}
