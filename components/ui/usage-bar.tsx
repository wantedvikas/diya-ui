"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColors, ChartLegend, plain } from "@/components/ui/chart-parts"

export function UsageBar({
  label,
  items,
  max,
  format = plain,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: string; items: { label: string; value: number }[]; max: number; format?: (value: number) => string }) {
  const used = items.reduce((sum, d) => sum + d.value, 0)
  const scale = Math.max(max, used) // over the limit, the parts still fit in the bar
  return (
    <div data-slot="usage-bar" className={cn("grid w-full gap-3.5 text-sm", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-medium">{label}</span>
        <span className={cn("tabular-nums", used > max ? "font-medium text-destructive" : "text-muted-foreground")}>
          {used > max ? `${format(used - max)} over ${format(max)}` : `${format(used)} of ${format(max)}`}
        </span>
      </div>
      <div role="meter" aria-label={label} aria-valuenow={used} aria-valuemin={0} aria-valuemax={max} aria-valuetext={`${format(used)} of ${format(max)}`} className="flex h-5 gap-0.5 overflow-hidden rounded-lg bg-well p-1 carved">
        {items.map((d, i) => d.value > 0 && <span key={d.label} className="h-full min-w-1 rounded-[3px] transition-[width] duration-500 ease-out" style={{ width: `${(d.value / scale) * 100}%`, backgroundColor: chartColors[i] }} />)}
      </div>
      <ChartLegend items={items.map((d) => ({ label: d.label, value: format(d.value) }))} />
    </div>
  )
}
