"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function Progress({
  value = null,
  label,
  className,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { label?: string }) {
  return (
    <div data-slot="progress" className={cn("grid w-full gap-2.5", className)}>
      {label && (
        <div className="flex justify-between text-sm font-medium">
          {label}
          {value !== null && <span className="text-muted-foreground tabular-nums">{Math.round(value)}%</span>}
        </div>
      )}
      <ProgressPrimitive.Root value={value} aria-label={label ?? "Progress"} className="relative h-2.5 overflow-hidden rounded-full bg-well carved" {...props}>
        <ProgressPrimitive.Indicator
          className={cn("absolute inset-y-0 rounded-full bg-lit transition-[width] duration-500 ease-out", value === null && "w-2/5 animate-sweep")}
          style={value === null ? undefined : { width: `${value}%` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}
