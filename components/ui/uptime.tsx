"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartTooltip, useWidth } from "@/components/ui/chart-parts"

const states = {
  up: { word: "No problems", color: "var(--success)" },
  slow: { word: "Some problems", color: "var(--warning)" },
  down: { word: "Down", color: "var(--destructive)" },
}
type Day = { date: string; state: keyof typeof states; note?: string }
const show = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

/** Shows as many of the latest days as fit. */
export function Uptime({ label, days, className, ...props }: React.ComponentProps<"div"> & { label: string; days: Day[] }) {
  const [box, width] = useWidth()
  const [at, setAt] = React.useState<number>()
  const shown = days.slice(-Math.floor(width / 7))
  const good = shown.filter((d) => d.state === "up").length
  const now = states[shown.at(-1)?.state ?? "up"]
  const day = at === undefined ? undefined : shown[at]
  const wide = width / shown.length

  return (
    <div data-slot="uptime" className={cn("grid w-full gap-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold">{label}</span>
        <span className="flex items-center gap-2 text-[13px]" style={{ color: now.color }}>
          <span aria-hidden className="size-2 rounded-full bg-current" /> {now.word}
        </span>
      </div>
      <div
        ref={box}
        role="img"
        tabIndex={0}
        aria-label={`${label}: ${good} of ${shown.length} days without problems. Use the arrow keys to read the days.`}
        onPointerMove={(e) => setAt(Math.min(shown.length - 1, Math.max(0, Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left) / wide))))}
        onPointerLeave={() => setAt(undefined)}
        onBlur={() => setAt(undefined)}
        onKeyDown={(e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
          if (!step) return
          e.preventDefault()
          setAt(Math.min(shown.length - 1, Math.max(0, (at ?? shown.length) + step)))
        }}
        className="relative flex h-9 touch-pan-y gap-[2px] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {shown.map((d, i) => (
          <span key={d.date} className={cn("h-full flex-1 rounded-[2px] transition-[scale,opacity] duration-100", at === i ? "scale-y-110" : d.state === "up" && "opacity-70")} style={{ backgroundColor: states[d.state].color }} />
        ))}
        {day && at !== undefined && (
          <ChartTooltip x={(at + 0.5) * wide} y={46} width={width} title={show(day.date)} rows={[{ label: day.note ?? states[day.state].word, value: "", color: states[day.state].color }]} />
        )}
      </div>
      <span aria-live="polite" className="sr-only">{day && `${show(day.date)}: ${day.note ?? states[day.state].word}`}</span>
      <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>{shown.length} days ago</span>
        <span>{((good / Math.max(1, shown.length)) * 100).toFixed(1)}% good days</span>
        <span>Today</span>
      </div>
    </div>
  )
}
