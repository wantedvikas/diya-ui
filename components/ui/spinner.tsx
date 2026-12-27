import * as React from "react"

import { cn } from "@/lib/utils"

export function Spinner({
  variant = "ring",
  label = "Loading",
  className,
  ...props
}: React.ComponentProps<"span"> & { variant?: "ring" | "dots" | "bars"; label?: string }) {
  return (
    <span role="status" aria-label={label} data-slot="spinner" className={cn("inline-flex size-6 items-center justify-center text-primary", className)} {...props}>
      {variant === "ring" && (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth={3.5} className="size-full animate-spin">
          <circle cx={12} cy={12} r={9} stroke="var(--border)" />
          <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeLinecap="round" />
        </svg>
      )}
      {variant !== "ring" &&
        [0, 140, 280].map((delay) => (
          <span
            key={delay}
            className={cn("mx-[6%] flex-1 bg-current", variant === "dots" ? "aspect-square animate-bounce rounded-full" : "h-3/4 animate-pulse rounded-sm")}
            style={{ animationDelay: `${delay}ms`, animationDuration: "900ms" }}
          />
        ))}
    </span>
  )
}
