"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useWidth } from "@/components/ui/chart-parts"

const DAY = 86400000
const LABELS = 128
const day = (text: string) => Date.parse(`${text}T00:00:00Z`) / DAY
const show = (d: number, options: Intl.DateTimeFormatOptions) => new Date(d * DAY).toLocaleDateString("en-GB", { timeZone: "UTC", ...options })

export type Task = { id: string; label: string; start: string; end: string; progress?: number }

export function Gantt({ tasks, today, "aria-label": label = "Plan", className, ...props }: React.ComponentProps<"div"> & { tasks: Task[]; today?: string }) {
  const [box, width] = useWidth(640)
  if (!tasks.length) return null
  const first = Math.min(...tasks.map((t) => day(t.start)))
  const count = Math.max(...tasks.map((t) => day(t.end))) - first + 1
  const one = Math.max(30, (width - LABELS) / count)
  const weekend = (d: number) => [0, 6].includes(new Date(d * DAY).getUTCDay())
  const now = today === undefined ? undefined : day(today) - first

  return (
    <div ref={box} data-slot="gantt" className={cn("w-full overflow-x-auto rounded-2xl bg-card raised-4", className)} {...props}>
      <div role="table" aria-label={label} className="relative text-sm" style={{ width: LABELS + one * count }}>
        <div aria-hidden className="flex h-14 border-b">
          <span className="sticky left-0 z-2 shrink-0 bg-card" style={{ width: LABELS }} />
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={cn("grid shrink-0 content-center justify-items-center text-xs text-muted-foreground tabular-nums", i === now && "font-semibold text-lit")} style={{ width: one }}>
              <span>{show(first + i, { weekday: "narrow" })}</span>
              <span className="text-[13px]">{show(first + i, { day: "numeric" })}</span>
            </span>
          ))}
        </div>
        <div aria-hidden className="absolute top-14 bottom-0" style={{ left: LABELS }}>
          {Array.from({ length: count }, (_, i) => weekend(first + i) && <span key={i} className="absolute inset-y-0 bg-panel" style={{ left: i * one, width: one }} />)}
          {now !== undefined && now >= 0 && now < count && <span className="absolute inset-y-0 z-1 w-0.5 -translate-x-1/2 bg-lit" style={{ left: (now + 0.5) * one }} />}
        </div>
        {tasks.map((task) => {
          const from = day(task.start) - first
          const days = day(task.end) - day(task.start) + 1
          return (
            <div key={task.id} role="row" className="relative flex h-13 items-center border-t first-of-type:border-0">
              <span role="rowheader" className="sticky left-0 z-2 flex h-full shrink-0 items-center truncate border-r bg-card pr-2 pl-5 font-medium" style={{ width: LABELS }}>{task.label}</span>
              <span
                role="cell"
                className="absolute h-7 overflow-hidden rounded-lg bg-secondary raised-1"
                style={{ left: LABELS + from * one + 2, width: days * one - 4 }}
              >
                <span aria-hidden className="absolute inset-y-0 left-0 bg-muted-foreground/35" style={{ width: `${task.progress ?? 0}%` }} />
                <span className="sr-only">{show(day(task.start), { day: "numeric", month: "long" })} to {show(day(task.end), { day: "numeric", month: "long" })}</span>
                {task.progress !== undefined && <span className="relative flex h-full items-center px-2.5 text-xs font-medium tabular-nums">{task.progress}%</span>}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
