"use client"

import * as React from "react"
import { Star } from "lucide-react"

import { cn } from "@/lib/utils"
import { Rating } from "@/components/ui/rating"

export function RatingBreakdown({
  counts,
  value,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<"div"> & { counts: number[]; value?: number | null; onValueChange?: (stars: number | null) => void }) {
  const total = counts.reduce((sum, n) => sum + n, 0)
  const average = total ? counts.reduce((sum, n, i) => sum + n * (counts.length - i), 0) / total : 0
  const Row = onValueChange ? "button" : "div"
  return (
    <div data-slot="rating-breakdown" className={cn("@container w-full", className)} {...props}>
      <div className="grid items-center gap-x-8 gap-y-5 @sm:grid-cols-[auto_minmax(0,1fr)]">
        <div className="grid justify-items-start gap-2">
          <span className="text-5xl leading-none font-semibold tracking-tight tabular-nums">{average.toFixed(1)}</span>
          <Rating readOnly max={counts.length} value={Number(average.toFixed(1))} />
          <span className="text-[13px] text-muted-foreground tabular-nums">{total.toLocaleString("en-US")} reviews</span>
        </div>
        <div className="grid">
          {counts.map((count, i) => {
            const stars = counts.length - i
            const share = total ? Math.round((count / total) * 100) : 0
            return (
              <Row
                key={stars}
                {...(onValueChange && { type: "button" as const, "aria-pressed": value === stars, onClick: () => onValueChange(value === stars ? null : stars) })}
                className={cn(
                  "grid grid-cols-[2rem_minmax(0,1fr)_2.5rem] items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] tabular-nums transition-opacity",
                  onValueChange && "cursor-pointer hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring",
                  value != null && value !== stars && "opacity-45"
                )}
              >
                <span className="flex items-center gap-1 font-medium">{stars}<Star aria-hidden className="size-3.5 fill-muted-foreground text-muted-foreground" /><span className="sr-only">stars</span></span>
                <span className="h-2.5 overflow-hidden rounded-full bg-well carved"><span className="block h-full rounded-full bg-lit transition-[width] duration-500 ease-out" style={{ width: `${share}%` }} /></span>
                <span className="text-right text-muted-foreground">{share}%</span>
              </Row>
            )
          })}
        </div>
      </div>
    </div>
  )
}
