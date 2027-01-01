import * as React from "react"

import { cn } from "@/lib/utils"

const HOUR = 56
const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
export type ScheduleEvent = { id: string; title: string; start: string; end: string; detail?: string }

/** Gives every event a lane, and tells how many lanes its group of overlapping events needs. */
function lanes(events: ScheduleEvent[]) {
  const sorted = [...events].sort((a, b) => minutes(a.start) - minutes(b.start) || minutes(b.end) - minutes(a.end))
  const out: { event: ScheduleEvent; lane: number; of: number }[] = []
  let group: typeof out = []
  let ends: number[] = [] // when each lane is free again
  for (const event of sorted) {
    if (ends.length && minutes(event.start) >= Math.max(...ends)) {
      group.forEach((g) => (g.of = ends.length))
      group = []
      ends = []
    }
    const free = ends.findIndex((end) => end <= minutes(event.start))
    const lane = free < 0 ? ends.length : free
    ends[lane] = minutes(event.end)
    const placed = { event, lane, of: 1 }
    group.push(placed)
    out.push(placed)
  }
  group.forEach((g) => (g.of = ends.length))
  return out
}

export function DaySchedule({
  events,
  from = 8,
  to = 20,
  now,
  onPick,
  className,
  ...props
}: React.ComponentProps<"div"> & { events: ScheduleEvent[]; from?: number; to?: number; now?: string; onPick?: (id: string) => void }) {
  const y = (time: string) => ((minutes(time) - from * 60) / 60) * HOUR
  const Block = onPick ? "button" : "div"
  return (
    <div data-slot="day-schedule" className={cn("w-full overflow-y-auto rounded-2xl bg-card p-4 raised-4", className)} {...props}>
      <div className="relative ml-12" style={{ height: (to - from) * HOUR }}>
        {Array.from({ length: to - from + 1 }, (_, i) => (
          <div key={i} aria-hidden className="absolute inset-x-0 border-t" style={{ top: i * HOUR }}>
            <span className="absolute -top-2 -left-12 w-9 text-right text-xs text-muted-foreground tabular-nums">{String(from + i).padStart(2, "0")}:00</span>
          </div>
        ))}
        {lanes(events).map(({ event, lane, of }) => {
          const height = y(event.end) - y(event.start) - 3
          return (
            <Block
              key={event.id}
              {...(onPick && { type: "button" as const, onClick: () => onPick(event.id) })}
              className={cn(
                "absolute flex flex-col items-start overflow-hidden rounded-lg bg-panel py-1.5 pr-2 pl-3.5 text-left text-[13px] leading-snug raised-2 before:absolute before:inset-y-1.5 before:left-1.5 before:w-[3px] before:rounded-full before:bg-lit",
                onPick && "cursor-pointer transition-[box-shadow,translate] duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:pressed-1"
              )}
              style={{ top: y(event.start) + 1.5, height, left: `calc(${(lane / of) * 100}% + 4px)`, width: `calc(${100 / of}% - 8px)` }}
            >
              <span className="max-w-full shrink-0 truncate font-medium">{event.title}</span>
              {height > 38 && <span className="max-w-full shrink-0 truncate text-xs text-muted-foreground tabular-nums">{event.start} – {event.end}</span>}
              {height > 70 && event.detail && <span className="mt-1 text-xs text-muted-foreground">{event.detail}</span>}
              {height <= 38 && <span className="sr-only">{event.start} to {event.end}</span>}
            </Block>
          )
        })}
        {now && (
          <div role="img" aria-label={`It is ${now}`} className="pointer-events-none absolute inset-x-0 z-1 h-0.5 -translate-y-1/2 bg-lit" style={{ top: y(now) }}>
            <span className="absolute top-1/2 -left-1 size-2.5 -translate-y-1/2 rounded-full bg-lit raised-1" />
          </div>
        )}
      </div>
    </div>
  )
}
