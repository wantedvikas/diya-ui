"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** Two areas with an edge you can drag. Put another one inside for three. */
export function Resizable({
  orientation = "horizontal",
  defaultSize = 50,
  min = 15,
  max = 85,
  onSizeChange,
  className,
  children,
  "aria-label": label = "Resize",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  orientation?: "horizontal" | "vertical"
  defaultSize?: number
  min?: number
  max?: number
  onSizeChange?: (percent: number) => void
  children: [React.ReactNode, React.ReactNode]
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState(defaultSize)
  const across = orientation === "horizontal"

  function set(next: number) {
    const clean = Math.min(max, Math.max(min, Math.round(next * 10) / 10))
    setSize(clean)
    if (clean !== size) onSizeChange?.(clean)
  }

  return (
    <div ref={box} data-slot="resizable" className={cn("flex size-full min-h-0 min-w-0", !across && "flex-col", className)} {...props}>
      <div className="min-h-0 min-w-0 overflow-auto" style={{ flex: `${size} 1 0` }}>{children[0]}</div>
      <div
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-orientation={across ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(size)}
        aria-valuemin={min}
        aria-valuemax={max}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const area = box.current!.getBoundingClientRect()
          set(across ? ((e.clientX - area.left) / area.width) * 100 : ((e.clientY - area.top) / area.height) * 100)
        }}
        onDoubleClick={() => set(defaultSize)}
        onKeyDown={(e) => {
          const next = { [across ? "ArrowLeft" : "ArrowUp"]: size - 2, [across ? "ArrowRight" : "ArrowDown"]: size + 2, Home: min, End: max }[e.key]
          if (next === undefined) return
          e.preventDefault()
          set(next)
        }}
        className={cn(
          "group/edge relative z-1 grid shrink-0 touch-none place-items-center focus-visible:outline-none",
          "before:absolute before:bg-border",
          across ? "w-4 cursor-col-resize before:inset-y-0 before:w-px" : "h-4 cursor-row-resize before:inset-x-0 before:h-px"
        )}
      >
        <span
          className={cn(
            "relative rounded-full bg-card raised-2 group-hover/edge:bg-lit group-focus-visible/edge:outline-2 group-focus-visible/edge:outline-offset-2 group-focus-visible/edge:outline-ring group-active/edge:bg-lit",
            across ? "h-9 w-2" : "h-2 w-9"
          )}
        />
      </div>
      <div className="min-h-0 min-w-0 overflow-auto" style={{ flex: `${100 - size} 1 0` }}>{children[1]}</div>
    </div>
  )
}
