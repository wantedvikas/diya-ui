"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export type CalendarEvent = { date: string; title: string; time?: string; color?: 1 | 2 | 3 | 4 }
const DAY = 86400000
const iso = (t: number) => new Date(t).toISOString().slice(0, 10)
const show = (date: string, options: Intl.DateTimeFormatOptions) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...options })

export function EventCalendar({
  events,
  month: start,
  onPick,
  className,
  ...props
}: React.ComponentProps<"div"> & { events: CalendarEvent[]; month: string; onPick?: (date: string) => void }) {
  const [month, setMonth] = React.useState(start)
  const [picked, setPicked] = React.useState<string>()
  const first = Date.parse(`${month}-01T00:00:00Z`)
  const offset = (new Date(first).getUTCDay() + 6) % 7 // weeks start on Monday
  const [y, m] = month.split("-").map(Number)
  const length = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const days = Array.from({ length: Math.ceil((offset + length) / 7) * 7 }, (_, i) => iso(first + (i - offset) * DAY))
  const on = (date: string) => events.filter((e) => e.date === date).sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""))
  const shift = (by: number) => {
    setMonth(iso(Date.UTC(y, m - 1 + by, 1)).slice(0, 7))
    setPicked(undefined)
  }
  const dot = (event: CalendarEvent) => <span aria-hidden className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: `var(--chart-${event.color ?? 1})` }} />

  return (
    <div data-slot="event-calendar" className={cn("grid w-full gap-4 rounded-2xl bg-card p-4 raised-4 sm:p-5", className)} {...props}>
      <div className="flex items-center gap-1">
        <h3 aria-live="polite" className="flex-1 pl-1 font-semibold">{show(`${month}-01`, { month: "long", year: "numeric" })}</h3>
        <Button size="icon-sm" variant="ghost" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft /></Button>
        <Button size="icon-sm" variant="ghost" aria-label="Next month" onClick={() => shift(1)}><ChevronRight /></Button>
      </div>
      <div>
        <div aria-hidden className="grid grid-cols-7 pb-2 text-center text-xs text-muted-foreground">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((date) => {
            const list = on(date)
            return (
              <button
                key={date}
                type="button"
                aria-pressed={date === picked}
                aria-label={`${show(date, { weekday: "long", day: "numeric", month: "long" })}, ${list.length ? list.map((e) => e.title).join(", ") : "nothing"}`}
                onClick={() => {
                  setPicked(date)
                  onPick?.(date)
                }}
                className={cn(
                  "flex h-13 min-w-0 cursor-pointer flex-col items-stretch gap-1 rounded-lg bg-panel p-1.5 text-left text-xs transition-[box-shadow,background-color] duration-100 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-well aria-pressed:carved sm:h-21",
                  !date.startsWith(month) && "opacity-45"
                )}
              >
                <span className="px-0.5 font-medium tabular-nums max-sm:text-center">{Number(date.slice(8))}</span>
                <span className="flex justify-center gap-1 sm:hidden">{list.slice(0, 3).map((e, i) => <React.Fragment key={i}>{dot(e)}</React.Fragment>)}</span>
                {list.slice(0, list.length > 2 ? 1 : 2).map((e, i) => (
                  <span key={i} className="hidden min-w-0 items-center gap-1.5 rounded-sm bg-card px-1.5 py-0.5 raised-1 sm:flex">
                    {dot(e)}
                    <span className="truncate">{e.title}</span>
                  </span>
                ))}
                {list.length > 2 && <span className="hidden px-1 text-muted-foreground sm:block">{list.length - 1} more</span>}
              </button>
            )
          })}
        </div>
      </div>
      {picked && (
        <div aria-live="polite" className="grid animate-fade-in gap-2 border-t pt-4 text-sm">
          <p className="font-medium">{show(picked, { weekday: "long", day: "numeric", month: "long" })}</p>
          {on(picked).map((e, i) => (
            <p key={i} className="flex items-center gap-2.5">
              {dot(e)} {e.title} <span className="ml-auto text-muted-foreground tabular-nums">{e.time}</span>
            </p>
          ))}
          {!on(picked).length && <p className="text-muted-foreground">Nothing planned</p>}
        </div>
      )}
    </div>
  )
}
