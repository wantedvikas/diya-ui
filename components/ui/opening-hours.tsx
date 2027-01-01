"use client"

import * as React from "react"
import { CopyCheck } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
export type Hours = { open: boolean; from: string; to: string }[]
const start: Hours = names.map((_, i) => ({ open: i < 6, from: "10:00", to: "20:00" }))

const time = "w-24 px-2.5 text-foreground tabular-nums [&::-webkit-calendar-picker-indicator]:hidden"

/** A closing time before the opening time means it closes after midnight. */
export function OpeningHours({
  value,
  defaultValue = start,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & { value?: Hours; defaultValue?: Hours; onValueChange?: (value: Hours) => void }) {
  const [inner, setInner] = React.useState(defaultValue)
  const hours = value ?? inner

  function change(next: Hours) {
    setInner(next)
    onValueChange?.(next)
  }
  const edit = (i: number, part: Partial<Hours[number]>) => change(hours.map((h, n) => (n === i ? { ...h, ...part } : h)))
  const first = hours.findIndex((h) => h.open)

  return (
    <div data-slot="opening-hours" className={cn("grid w-full", className)} {...props}>
      {hours.map((day, i) => (
        <div key={names[i]} role="group" aria-label={names[i]} className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 border-t py-2 first:border-0">
          <label className="flex w-34 cursor-pointer items-center gap-3 text-sm font-medium">
            <Switch size="sm" checked={day.open} onCheckedChange={(open) => edit(i, { open })} />
            {names[i]}
          </label>
          {day.open ? (
            <div className="flex animate-fade-in items-center gap-2 text-sm text-muted-foreground">
              <Input type="time" required aria-label="Opens" value={day.from} onChange={(e) => edit(i, { from: e.target.value })} className={time} />
              to
              <Input type="time" required aria-label="Closes" value={day.to} onChange={(e) => edit(i, { to: e.target.value })} className={time} />
              {i === first && (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Use these times for every open day"
                  title="Use for every open day"
                  onClick={() => change(hours.map((h) => (h.open ? day : h)))}
                >
                  <CopyCheck />
                </Button>
              )}
            </div>
          ) : (
            <span className="text-sm text-muted-foreground">Closed</span>
          )}
        </div>
      ))}
    </div>
  )
}
