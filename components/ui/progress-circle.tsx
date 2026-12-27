import * as React from "react"

import { cn } from "@/lib/utils"

export function ProgressCircle({
  value,
  size = 96,
  className,
  children,
  "aria-label": label = "Progress",
  ...props
}: React.ComponentProps<"div"> & { value: number; size?: number }) {
  const part = Math.min(100, Math.max(0, value))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={part}
      aria-valuemin={0}
      aria-valuemax={100}
      data-slot="progress-circle"
      className={cn("relative grid shrink-0 place-items-center rounded-full", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90">
        <circle cx={50} cy={50} r={45} fill="none" stroke="var(--well)" strokeWidth={8} />
        {part > 0 && (
          <circle
            cx={50}
            cy={50}
            r={45}
            pathLength={100}
            fill="none"
            stroke="var(--lit)"
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={`${part} 200`}
            className="transition-[stroke-dasharray] duration-500 ease-out"
          />
        )}
      </svg>
      <span className="relative font-semibold tabular-nums" style={{ fontSize: size * 0.2 }}>
        {children ?? `${Math.round(part)}%`}
      </span>
    </div>
  )
}
