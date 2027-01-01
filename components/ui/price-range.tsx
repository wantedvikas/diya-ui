"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"

export function PriceRange({
  counts,
  min,
  max,
  step = 1,
  value,
  defaultValue = [min, max],
  onValueChange,
  format = (n) => n.toLocaleString("en-US"),
  "aria-label": label = "Price",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  counts: number[]
  min: number
  max: number
  step?: number
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  format?: (value: number) => string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [low, high] = value ?? inner
  const most = Math.max(...counts, 1)
  const middle = (i: number) => min + ((i + 0.5) / counts.length) * (max - min)
  const inside = (i: number) => middle(i) >= low && middle(i) <= high
  const total = counts.reduce((sum, n, i) => sum + (inside(i) ? n : 0), 0)

  return (
    <div data-slot="price-range" className={cn("grid w-full gap-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold tabular-nums">{format(low)} – {format(high)}</span>
        <span className="text-[13px] text-muted-foreground tabular-nums">about {total} items</span>
      </div>
      <div>
        {/* Padded by half a thumb, so the bars line up with the values of the slider. */}
        <div aria-hidden className="flex h-20 items-end gap-0.5 px-3">
          {counts.map((n, i) => (
            <span key={i} className={cn("flex-1 rounded-t-[3px] transition-colors duration-150", inside(i) ? "bg-lit" : "bg-muted-foreground/25")} style={{ height: `${Math.max(3, (n / most) * 100)}%` }} />
          ))}
        </div>
        <Slider
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={[low, high]}
          onValueChange={(next) => {
            setInner(next as [number, number])
            onValueChange?.(next as [number, number])
          }}
        />
      </div>
    </div>
  )
}
