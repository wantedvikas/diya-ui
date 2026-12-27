"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartTable, ChartTooltip, plain, useWidth } from "@/components/ui/chart-parts"

const CELL = 13
const STEP = CELL + 3
const LEFT = 32
const TOP = 20
const DAY = 86400000
const shades = ["var(--well)", ...[30, 52, 76, 100].map((n) => `color-mix(in oklab, var(--lit) ${n}%, var(--well))`)]
const show = (t: number, options: Intl.DateTimeFormatOptions) => new Date(t).toLocaleDateString("en-GB", { timeZone: "UTC", ...options })

/** One square per day, one column per week. Shows as many of the latest weeks as fit. */
export function Heatmap({
  data,
  label,
  format = plain,
  className,
  ...props
}: React.ComponentProps<"div"> & { data: { date: string; value: number }[]; label: string; format?: (n: number) => string }) {
  const [ref, width] = useWidth()
  const [over, setOver] = React.useState<number>()

  const days = data.map((d) => ({ t: Date.parse(`${d.date}T00:00:00Z`), value: d.value })).sort((a, b) => a.t - b.t)
  if (!days.length) return null
  const values = new Map(days.map((d) => [d.t, d.value]))
  const most = Math.max(...days.map((d) => d.value), 1)
  const level = (n: number) => (n <= 0 ? 0 : Math.ceil((n / most) * 4))

  // Weeks start on Monday.
  const monday = (t: number) => t - ((new Date(t).getUTCDay() + 6) % 7) * DAY
  const last = monday(days.at(-1)!.t)
  const all = (last - monday(days[0].t)) / DAY / 7 + 1
  const weeks = Math.max(1, Math.min(all, Math.floor((width - LEFT) / STEP)))
  const first = last - (weeks - 1) * 7 * DAY
  const at = (week: number, day: number) => first + (week * 7 + day) * DAY

  const months = Array.from({ length: weeks }, (_, w) => show(at(w, 0), { month: "short" }).slice(0, 3))
  const totals = new Map<string, number>()
  for (const d of days) {
    const month = show(d.t, { month: "long", year: "numeric" })
    totals.set(month, (totals.get(month) ?? 0) + d.value)
  }

  return (
    <div data-slot="heatmap" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3", className)} {...props}>
      <div ref={ref} className="relative">
        <svg
          aria-hidden
          width={LEFT + weeks * STEP}
          height={TOP + 7 * STEP}
          className="block touch-pan-y fill-muted-foreground text-[11px]"
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            const w = Math.floor((e.clientX - box.left - LEFT) / STEP)
            const d = Math.floor((e.clientY - box.top - TOP) / STEP)
            setOver(w >= 0 && w < weeks && d >= 0 && d < 7 && values.has(at(w, d)) ? at(w, d) : undefined)
          }}
          onPointerLeave={() => setOver(undefined)}
        >
          {["Mon", "Wed", "Fri"].map((day, i) => <text key={day} x={0} y={TOP + i * 2 * STEP + 10.5}>{day}</text>)}
          {months.map((month, w) => month !== months[w - 1] && (w > 0 || months[2] === month) && <text key={w} x={LEFT + w * STEP} y={10}>{month}</text>)}
          {Array.from({ length: weeks * 7 }, (_, i) => {
            const t = first + i * DAY
            const value = values.get(t)
            return value === undefined ? null : (
              <rect
                key={t}
                x={LEFT + Math.floor(i / 7) * STEP}
                y={TOP + (i % 7) * STEP}
                width={CELL}
                height={CELL}
                rx={3}
                fill={shades[level(value)]}
                stroke={over === t ? "var(--foreground)" : "var(--rim)"}
                strokeWidth={over === t ? 1.5 : 0.5}
              />
            )
          })}
        </svg>
        {over !== undefined && (
          <ChartTooltip
            x={LEFT + Math.floor((over - first) / DAY / 7) * STEP + CELL / 2}
            y={TOP}
            width={width}
            title={show(over, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
            rows={[{ label, value: format(values.get(over)!), color: shades[level(values.get(over)!)] }]}
          />
        )}
      </div>
      <div aria-hidden className="flex items-center gap-1 pl-8 text-xs text-muted-foreground">
        <span className="mr-1">Less</span>
        {shades.map((shade) => <span key={shade} className="size-3.25 rounded-[3px] border border-rim" style={{ backgroundColor: shade }} />)}
        <span className="ml-1">More</span>
      </div>
      <ChartTable caption={`${label} per month`} head={["Month", label]} rows={Array.from(totals, ([month, total]) => [month, format(total)])} />
    </div>
  )
}
