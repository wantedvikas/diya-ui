import * as React from "react"

import { cn } from "@/lib/utils"

const MARKS = 41

/** A needle on a half circle, for a value that has a normal range. */
export function Gauge({
  value,
  min = 0,
  max = 100,
  label,
  size = 240,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { value: number; min?: number; max?: number; label: string; size?: number }) {
  const part = Math.min(1, Math.max(0, (value - min) / (max - min)))
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      data-slot="gauge"
      className={cn("grid justify-items-center rounded-2xl bg-card px-5 pt-5 pb-4 raised-4", className)}
      {...props}
    >
      <div className="relative w-full overflow-hidden rounded-xl bg-well carved" style={{ maxWidth: size, width: size }}>
        <svg viewBox="0 0 200 112" aria-hidden className="block w-full text-[10px]">
          {Array.from({ length: MARKS }, (_, i) => (
            <line
              key={i}
              x1={100}
              x2={100}
              y1={16}
              y2={i % 10 === 0 ? 28 : 22}
              transform={`rotate(${(i / (MARKS - 1)) * 150 - 75} 100 110)`}
              stroke={i / (MARKS - 1) <= part ? "var(--lit)" : "var(--muted-foreground)"}
              strokeOpacity={i / (MARKS - 1) <= part ? 1 : 0.5}
              strokeWidth={i % 10 === 0 ? 2 : 1.4}
              strokeLinecap="round"
              className="transition-[stroke] duration-500"
            />
          ))}
          <g className="transition-transform duration-700 ease-spring motion-reduce:transition-none" style={{ transform: `rotate(${part * 150 - 75}deg)`, transformOrigin: "100px 110px" }}>
            <line x1={100} x2={100} y1={110} y2={33} stroke="var(--foreground)" strokeWidth={2.4} strokeLinecap="round" />
          </g>
          <circle cx={100} cy={112} r={13} fill="var(--card)" stroke="var(--rim)" />
        </svg>
      </div>
      <div className="flex w-full items-baseline justify-between gap-4 pt-3.5 text-sm text-muted-foreground">
        {label}
        <span className="text-lg font-semibold text-foreground tabular-nums">{children ?? value}</span>
      </div>
    </div>
  )
}
