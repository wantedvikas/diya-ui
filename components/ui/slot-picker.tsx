"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const show = (date: string, options: Intl.DateTimeFormatOptions) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...options })
function clock(time: string) {
  const [h, m] = time.split(":").map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`
}

export function SlotPicker({
  days,
  value,
  defaultValue = "",
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  days: { date: string; slots: { time: string; taken?: boolean }[] }[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const free = (day: (typeof days)[number]) => day.slots.filter((s) => !s.taken).length
  const [date, setDate] = React.useState(() => current.split("T")[0] || (days.find(free) ?? days[0])?.date)
  const day = days.find((d) => d.date === date)

  return (
    <div data-slot="slot-picker" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-5", className)} {...props}>
      <div role="group" aria-label="Day" className="-m-1.5 flex gap-2.5 overflow-x-auto p-1.5 pb-3 [scrollbar-width:none]">
        {days.map((d) => (
          <button
            key={d.date}
            type="button"
            aria-pressed={d.date === date}
            aria-label={`${show(d.date, { weekday: "long", day: "numeric", month: "long" })}, ${free(d)} free`}
            disabled={!free(d)}
            onClick={() => setDate(d.date)}
            className="grid min-w-16 flex-1 cursor-pointer justify-items-center rounded-xl bg-card py-2.5 transition-[box-shadow,translate,background-color] duration-100 raised-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45 aria-pressed:bg-well aria-pressed:pressed-2"
          >
            <span className="text-xs text-muted-foreground">{show(d.date, { weekday: "short" })}</span>
            <span className="text-lg leading-tight font-semibold tabular-nums">{show(d.date, { day: "numeric" })}</span>
            <span className={cn("mt-1 h-1 w-4 rounded-full", d.date === date ? "bg-lit" : "bg-transparent")} />
          </button>
        ))}
      </div>
      <div role="group" aria-label="Time" className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2.5">
        {day?.slots.map(({ time, taken }) => {
          const id = `${date}T${time}`
          return (
            <button
              key={id}
              type="button"
              disabled={taken}
              aria-pressed={id === current}
              onClick={() => {
                setInner(id)
                onValueChange?.(id)
              }}
              className="h-10 cursor-pointer rounded-lg bg-card text-[13px] font-medium tabular-nums transition-[box-shadow,translate] duration-100 raised-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:pressed-1 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground disabled:line-through disabled:opacity-60 disabled:shadow-none aria-pressed:bg-lit aria-pressed:text-lit-foreground aria-pressed:[--hi:rgba(255,255,255,0.35)]"
            >
              {clock(time)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
