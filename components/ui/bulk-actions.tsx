"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Sits at the bottom of the nearest scrolling area while something is selected. */
export function BulkActions({
  count,
  onClear,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { count: number; onClear: () => void }) {
  const clear = React.useRef(onClear)
  React.useEffect(() => {
    clear.current = onClear
  })
  React.useEffect(() => {
    if (!count) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && !e.defaultPrevented && clear.current()
    document.addEventListener("keydown", esc)
    return () => document.removeEventListener("keydown", esc)
  }, [count])

  return (
    <>
      <span aria-live="polite" className="sr-only">{count ? `${count} selected` : ""}</span>
      {count > 0 && (
        <div
          role="toolbar"
          aria-label="Actions for the selected rows"
          data-slot="bulk-actions"
          className={cn("sticky bottom-4 z-20 mx-auto flex w-fit max-w-full animate-pop-in flex-wrap items-center gap-1.5 rounded-xl bg-popover p-2 floating", className)}
          {...props}
        >
          <Button size="icon-sm" variant="ghost" aria-label="Clear the selection" onClick={onClear}>
            <X />
          </Button>
          <span className="pr-1 text-sm font-medium tabular-nums sm:pr-3">{count} selected</span>
          {children}
        </div>
      )}
    </>
  )
}
