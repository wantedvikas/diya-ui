"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function ScoreScale({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 10,
  low = "Not likely",
  high = "Very likely",
  "aria-label": label = "Score",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  low?: string
  high?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const name = React.useId()
  const current = value ?? inner
  return (
    <div role="radiogroup" aria-label={`${label}, from ${min}, ${low}, to ${max}, ${high}`} data-slot="score-scale" className={cn("grid w-full gap-2.5", className)} {...props}>
      <div className="flex gap-0.5 rounded-xl bg-well p-1 carved">
        {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => (
          <label
            key={n}
            className={cn(
              "grid h-10 min-w-0 flex-1 cursor-pointer place-items-center rounded-lg text-sm font-medium tabular-nums transition-[box-shadow,background-color,color] duration-150 has-focus-visible:outline-2 has-focus-visible:outline-ring",
              current === n ? "bg-lit text-lit-foreground raised-2 [--hi:rgba(255,255,255,0.35)]" : "text-muted-foreground hover:bg-card hover:text-foreground hover:raised-1"
            )}
          >
            <input
              type="radio"
              name={name}
              value={n}
              checked={current === n}
              onChange={() => {
                setInner(n)
                onValueChange?.(n)
              }}
              className="sr-only"
            />
            {n}
          </label>
        ))}
      </div>
      <div aria-hidden className="flex justify-between px-1 text-[13px] text-muted-foreground">
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  )
}
