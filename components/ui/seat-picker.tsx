"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function SeatPicker({
  rows,
  value,
  defaultValue = [],
  onValueChange,
  max = 10,
  front = "Screen",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  rows: { name: string; seats: string }[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  max?: number
  front?: React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const map = React.useRef<HTMLDivElement>(null)
  const current = value ?? inner
  const wide = Math.max(...rows.map((r) => r.seats.length))
  const [spot, setSpot] = React.useState<string>()
  const firstFree = rows.flatMap((r, y) => [...r.seats].map((s, x) => ({ s, at: `${y}-${x}` }))).find(({ s }) => s === "o")?.at

  function toggle(id: string) {
    const next = current.includes(id) ? current.filter((s) => s !== id) : [...current, id]
    if (next.length > max) return
    setInner(next)
    onValueChange?.(next)
  }

  function walk(e: React.KeyboardEvent, y: number, x: number) {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]
    if (!step) return
    e.preventDefault()
    // Skips gaps and taken seats.
    for (let r = y + step[0], c = x + step[1]; r >= 0 && r < rows.length && c >= 0 && c < wide; r += step[0], c += step[1]) {
      const seat = map.current?.querySelector<HTMLButtonElement>(`[data-at="${r}-${c}"]:enabled`)
      if (seat) return seat.focus()
    }
  }

  return (
    <div data-slot="seat-picker" className={cn("grid w-full justify-items-center gap-6", className)} {...props}>
      <div className="grid w-4/5 justify-items-center gap-2 text-xs text-muted-foreground">
        <span className="h-2 w-full rounded-full bg-card raised-3" />
        {front}
      </div>
      <div ref={map} role="group" aria-label="Seats" className="grid w-full gap-1.5">
        {rows.map((row, y) => {
          let number = 0
          return (
            <div key={row.name} role="group" aria-label={`Row ${row.name}`} className="grid items-center gap-1 sm:gap-1.5" style={{ gridTemplateColumns: `1rem repeat(${wide}, minmax(0, 1fr)) 1rem` }}>
              <span aria-hidden className="text-xs text-muted-foreground">{row.name}</span>
              {[...row.seats].map((sign, x) => {
                if (sign === " ") return <span key={x} />
                const id = `${row.name}${++number}`
                const on = current.includes(id)
                const at = `${y}-${x}`
                return (
                  <button
                    key={x}
                    type="button"
                    data-at={at}
                    aria-label={`${id}${sign === "x" ? ", taken" : ""}`}
                    aria-pressed={on}
                    disabled={sign === "x"}
                    tabIndex={(spot ?? firstFree) === at ? 0 : -1}
                    onFocus={() => setSpot(at)}
                    onKeyDown={(e) => walk(e, y, x)}
                    onClick={() => toggle(id)}
                    className="aspect-square cursor-pointer rounded-t-lg rounded-b-sm bg-card text-[11px] font-medium text-muted-foreground tabular-nums transition-[box-shadow,translate,background-color] duration-100 raised-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-well disabled:text-transparent disabled:carved aria-pressed:bg-lit aria-pressed:text-lit-foreground aria-pressed:[--hi:rgba(255,255,255,0.35)]"
                  >
                    {number}
                  </button>
                )
              })}
            </div>
          )
        })}
      </div>
      <ul aria-hidden className="flex flex-wrap justify-center gap-5 text-xs text-muted-foreground [&>li]:flex [&>li]:items-center [&>li]:gap-2 [&_span]:size-4 [&_span]:rounded-t-[5px] [&_span]:rounded-b-[2px]">
        <li><span className="bg-card raised-1" /> Free</li>
        <li><span className="bg-lit raised-1" /> Yours</li>
        <li><span className="bg-well carved" /> Taken</li>
      </ul>
    </div>
  )
}
