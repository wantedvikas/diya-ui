"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Always the same number of slots, so the buttons do not move under the pointer. */
function slots(page: number, count: number): (number | null)[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, null, count]
  if (page >= count - 3) return [1, null, count - 4, count - 3, count - 2, count - 1, count]
  return [1, null, page - 1, page, page + 1, null, count]
}

export function Pagination({
  page,
  count,
  onPageChange,
  className,
  ...props
}: React.ComponentProps<"nav"> & { page: number; count: number; onPageChange: (page: number) => void }) {
  return (
    <nav aria-label="Pages" data-slot="pagination" className={cn("flex items-center gap-1.5", className)} {...props}>
      <Button size="icon-sm" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <ChevronLeft />
      </Button>
      <div className="flex slide-track gap-0.5 rounded-xl bg-well p-1 carved before:rounded-md before:bg-card before:raised-1">
        {slots(page, count).map((n, i) =>
          n === null ? (
            <span key={i} aria-hidden className="grid h-8 w-7 place-items-center text-sm text-muted-foreground sm:w-8">
              …
            </span>
          ) : (
            <button
              key={i}
              type="button"
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              onClick={() => onPageChange(n)}
              className="relative h-8 min-w-7 cursor-pointer rounded-md px-1.5 text-sm font-medium text-muted-foreground tabular-nums transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:slide-on aria-[current=page]:text-foreground not-supports-[anchor-scope:--on]:aria-[current=page]:raised-1 sm:min-w-8"
            >
              {n}
            </button>
          )
        )}
      </div>
      <Button size="icon-sm" aria-label="Next page" disabled={page >= count} onClick={() => onPageChange(page + 1)}>
        <ChevronRight />
      </Button>
    </nav>
  )
}
