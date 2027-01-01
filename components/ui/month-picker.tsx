"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const months = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(Date.UTC(2000, i, 1))
  const name = (month: "short" | "long") => date.toLocaleDateString("en-GB", { month, timeZone: "UTC" })
  return { number: String(i + 1).padStart(2, "0"), short: name("short").slice(0, 3), long: name("long") }
})

export function MonthPicker({
  value,
  defaultValue = "",
  onValueChange,
  min = "0000-01",
  max = "9999-12",
  defaultYear,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  min?: string
  max?: string
  defaultYear?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const [year, setYear] = React.useState(() => defaultYear ?? (Number(current.slice(0, 4)) || new Date().getFullYear()))

  return (
    <div role="group" aria-label="Month" data-slot="month-picker" className={cn("grid w-full max-w-72 gap-3", className)} {...props}>
      <div className="flex items-center justify-between">
        <Button size="icon-sm" variant="ghost" aria-label="Previous year" disabled={`${year - 1}-12` < min} onClick={() => setYear(year - 1)}>
          <ChevronLeft />
        </Button>
        <span aria-live="polite" className="text-sm font-semibold tabular-nums">{year}</span>
        <Button size="icon-sm" variant="ghost" aria-label="Next year" disabled={`${year + 1}-01` > max} onClick={() => setYear(year + 1)}>
          <ChevronRight />
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {months.map(({ number, short, long }) => {
          const id = `${year}-${number}`
          return (
            <button
              key={id}
              type="button"
              aria-label={`${long} ${year}`}
              aria-pressed={id === current}
              disabled={id < min || id > max}
              onClick={() => {
                setInner(id)
                onValueChange?.(id)
              }}
              className="h-11 cursor-pointer rounded-lg text-sm font-medium transition-[box-shadow,background-color] duration-100 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:raised-1 aria-pressed:[--hi:rgba(255,255,255,0.22)]"
            >
              {short}
            </button>
          )
        })}
      </div>
    </div>
  )
}
