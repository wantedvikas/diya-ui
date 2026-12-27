import * as React from "react"
import { TrendingDown, TrendingUp } from "lucide-react"

import { cn } from "@/lib/utils"

export function Stat({
  label,
  value,
  change,
  downIsGood = false,
  trend,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  value: React.ReactNode
  change?: number
  downIsGood?: boolean
  trend?: number[]
}) {
  const up = (change ?? 0) >= 0
  const Icon = up ? TrendingUp : TrendingDown
  const low = Math.min(...(trend ?? [0]))
  const span = Math.max(...(trend ?? [0])) - low || 1
  return (
    <div data-slot="stat" className={cn("flex items-end justify-between gap-4 rounded-2xl bg-card p-5 raised-4", className)} {...props}>
      <div className="grid gap-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-3xl leading-none font-semibold tabular-nums">{value}</span>
        {change !== undefined && (
          <span className={cn("mt-1.5 flex items-center gap-1.5 text-[13px] font-medium", up !== downIsGood ? "text-success" : "text-destructive")}>
            <Icon className="size-4" />
            {Math.abs(change)}% {up ? "up" : "down"}
          </span>
        )}
        {children}
      </div>
      {trend && (
        <svg viewBox="0 0 96 40" aria-hidden className="h-10 w-24 shrink-0 overflow-visible">
          <polyline
            points={trend.map((n, i) => `${(i / (trend.length - 1)) * 96},${36 - ((n - low) / span) * 32}`).join(" ")}
            pathLength={1}
            strokeDasharray="1"
            className="animate-trace"
            fill="none"
            stroke="var(--lit)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  )
}
