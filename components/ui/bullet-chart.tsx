"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { plain } from "@/components/ui/chart-parts"

export function BulletChart({
  label,
  value,
  target,
  max,
  bands = [],
  format = plain,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: string; value: number; target: number; max: number; bands?: number[]; format?: (value: number) => string }) {
  const at = (n: number) => `${Math.min(100, Math.max(0, (n / max) * 100))}%`
  const steps = [...bands].sort((a, b) => b - a)
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={`${format(value)}, target ${format(target)}`}
      data-slot="bullet-chart"
      className={cn("grid w-full gap-2.5 text-sm", className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-medium">{label}</span>
        <span className="text-[13px] text-muted-foreground tabular-nums"><span className="text-sm font-semibold text-foreground">{format(value)}</span> of {format(target)}</span>
      </div>
      <div className="relative h-7">
        <div className="absolute inset-0 overflow-hidden rounded-md bg-well carved">
          {/* The widest band lies lowest, so every step back adds one more layer. */}
          {steps.map((n) => <span key={n} className="absolute inset-y-0 left-0 bg-foreground/8" style={{ width: at(n) }} />)}
        </div>
        <span className={cn("absolute top-1/2 left-0 h-2.5 -translate-y-1/2 rounded-r-full transition-[width] duration-500 ease-out", value >= target ? "bg-lit" : "bg-primary")} style={{ width: at(value) }} />
        <span className="absolute -inset-y-1 w-1 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-background" style={{ left: at(target) }} />
      </div>
    </div>
  )
}
