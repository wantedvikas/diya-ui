"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const EXTRA = 4 // rows drawn above and below the window, so a fast scroll shows no holes

export function VirtualList({
  count,
  rowHeight,
  height = 320,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { count: number; rowHeight: number; height?: number; children: (index: number) => React.ReactNode }) {
  const [top, setTop] = React.useState(0)
  const first = Math.max(0, Math.floor(top / rowHeight) - EXTRA)
  const last = Math.min(count, Math.ceil((top + height) / rowHeight) + EXTRA)
  return (
    <div
      role="list"
      tabIndex={0}
      data-slot="virtual-list"
      onScroll={(e) => setTop(e.currentTarget.scrollTop)}
      style={{ height }}
      className={cn("w-full overflow-y-auto overscroll-contain rounded-2xl bg-card raised-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    >
      <div role="presentation" className="relative" style={{ height: count * rowHeight }}>
        {Array.from({ length: Math.max(0, last - first) }, (_, i) => first + i).map((i) => (
          <div key={i} role="listitem" aria-posinset={i + 1} aria-setsize={count} className="absolute inset-x-0" style={{ top: i * rowHeight, height: rowHeight }}>
            {children(i)}
          </div>
        ))}
      </div>
    </div>
  )
}
