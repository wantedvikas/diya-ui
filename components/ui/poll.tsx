"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export function Poll({
  question,
  options,
  value,
  defaultValue,
  onValueChange,
  closed = false,
  className,
  ...props
}: Omit<React.ComponentProps<"fieldset">, "defaultValue"> & {
  question: string
  options: { id: string; label: string; votes: number }[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  closed?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const name = React.useId()
  const mine = value ?? inner
  const show = closed || mine !== undefined
  const votes = (o: (typeof options)[number]) => o.votes + (o.id === mine ? 1 : 0)
  const total = options.reduce((sum, o) => sum + votes(o), 0)
  return (
    <fieldset data-slot="poll" className={cn("w-full min-w-0 text-sm", className)} {...props}>
      <legend className="float-left mb-4 w-full font-semibold">{question}</legend>
      <div className="clear-both grid gap-3">
        {options.map((option) => {
          const share = total ? Math.round((votes(option) / total) * 100) : 0
          const on = option.id === mine
          return (
            <label
              key={option.id}
              className={cn(
                "relative flex min-h-11 items-center gap-2.5 overflow-hidden rounded-xl px-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                show ? "bg-well carved" : "bg-card raised-2 active:pressed-2",
                !closed && "cursor-pointer"
              )}
            >
              <input
                type="radio"
                name={name}
                className="sr-only"
                disabled={closed}
                checked={on}
                onChange={() => {
                  setInner(option.id)
                  onValueChange?.(option.id)
                }}
              />
              <span aria-hidden className={cn("absolute inset-y-1 left-1 rounded-lg transition-[width] duration-700 ease-out motion-reduce:transition-none", on ? "bg-lit" : "bg-card raised-1")} style={{ width: show ? `calc(${share}% - 0.5rem)` : 0, opacity: show && share > 2 ? 1 : 0 }} />
              <span className={cn("relative flex items-center gap-2 font-medium", on && share > 30 && "text-lit-foreground")}>
                {option.label} {on && <Check aria-hidden className="size-4 animate-pop-in" />}
              </span>
              {show && <span className="relative ml-auto animate-fade-in rounded bg-well px-1 text-[13px] font-medium tabular-nums">{share}%</span>}
            </label>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3.5 text-[13px] text-muted-foreground tabular-nums">{total.toLocaleString("en-US")} votes{closed && ", closed"}</p>
    </fieldset>
  )
}
