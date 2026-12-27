"use client"

import * as React from "react"
import { ChevronsLeftRight } from "lucide-react"

import { cn } from "@/lib/utils"

/** Two versions of the same thing with a handle between them. */
export function CompareSlider({
  before,
  after,
  defaultValue = 50,
  beforeLabel,
  afterLabel,
  className,
  "aria-label": label = "Compare before and after",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  before: React.ReactNode
  after: React.ReactNode
  defaultValue?: number
  beforeLabel?: string
  afterLabel?: string
}) {
  const [at, setAt] = React.useState(defaultValue)
  const tag = "pointer-events-none absolute bottom-3 rounded-md bg-card px-2.5 py-1 text-xs font-medium text-foreground raised-1 transition-opacity"
  return (
    <div data-slot="compare-slider" className={cn("w-full rounded-2xl bg-card p-2 raised-4", className)} {...props}>
      <div className="relative overflow-hidden rounded-xl has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-ring [&_img]:block [&_img]:size-full [&_img]:object-cover">
        {after}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>{before}</div>
        {beforeLabel && <span className={cn(tag, "left-3", at < 24 && "opacity-0")}>{beforeLabel}</span>}
        {afterLabel && <span className={cn(tag, "right-3", at > 76 && "opacity-0")}>{afterLabel}</span>}
        <span aria-hidden className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-card text-foreground raised-3">
            <ChevronsLeftRight className="size-4.5" />
          </span>
        </span>
        <input
          type="range"
          aria-label={label}
          min={0}
          max={100}
          step={0.5}
          value={at}
          onChange={(e) => setAt(e.target.valueAsNumber)}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:w-px [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none"
        />
      </div>
    </div>
  )
}
