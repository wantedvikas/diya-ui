"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { NumberInput } from "@/components/ui/number-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const units = ["day", "week", "month", "year"] as const
/** days: 0 is Monday. Only used when unit is "week". */
export type Recurrence = { every: number; unit: (typeof units)[number]; days: number[] }

export function describe({ every, unit, days }: Recurrence) {
  const often = every === 1 ? `Every ${unit}` : `Every ${every} ${unit}s`
  if (unit !== "week" || !days.length) return often
  const names = [...days].sort().map((d) => week[d])
  return `${often} on ${new Intl.ListFormat("en-GB", { type: "conjunction" }).format(names)}`
}

/** The form calendars use, for example FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,TH */
export function toRule({ every, unit, days }: Recurrence) {
  const freq = { day: "DAILY", week: "WEEKLY", month: "MONTHLY", year: "YEARLY" }[unit]
  const on = unit === "week" && days.length ? `;BYDAY=${[...days].sort().map((d) => week[d].slice(0, 2).toUpperCase()).join(",")}` : ""
  return `FREQ=${freq};INTERVAL=${every}${on}`
}

export function RecurrencePicker({
  value,
  defaultValue = { every: 1, unit: "week", days: [0] },
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & { value?: Recurrence; defaultValue?: Recurrence; onValueChange?: (value: Recurrence) => void }) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner

  function change(part: Partial<Recurrence>) {
    const next = { ...current, ...part }
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div role="group" aria-label="Repeat" data-slot="recurrence-picker" className={cn("grid w-full gap-5", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
        Every
        <NumberInput aria-label="How many" min={1} max={99} value={current.every} onValueChange={(every) => change({ every })} />
        <Select value={current.unit} onValueChange={(unit) => change({ unit: unit as Recurrence["unit"] })}>
          <SelectTrigger aria-label="Unit" className="w-32"><SelectValue /></SelectTrigger>
          <SelectContent>
            {units.map((unit) => <SelectItem key={unit} value={unit}>{current.every === 1 ? unit : `${unit}s`}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      {current.unit === "week" && (
        <ToggleGroup type="multiple" aria-label="On these days" value={current.days.map(String)} onValueChange={(days) => change({ days: days.map(Number) })} className="w-full animate-fade-in">
          {week.map((name, i) => (
            <ToggleGroupItem key={name} value={String(i)} aria-label={name} className="h-9 flex-1 px-0 data-[state=on]:text-lit">
              {name.slice(0, 2)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <p aria-live="polite" className="text-sm text-muted-foreground">{describe(current)}</p>
    </div>
  )
}
