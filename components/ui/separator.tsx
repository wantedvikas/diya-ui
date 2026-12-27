import * as React from "react"

import { cn } from "@/lib/utils"

export function Separator({
  className,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  const line = cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px flex-1" : "w-px flex-1")
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="separator"
      className={cn(
        "flex items-center gap-4 text-sm text-muted-foreground",
        orientation === "horizontal" ? "w-full" : "flex-col self-stretch",
        className
      )}
      {...props}
    >
      <span className={line} />
      {children}
      {children && <span className={line} />}
    </div>
  )
}
