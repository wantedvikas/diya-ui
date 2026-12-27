"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type XY = { x: number; y: number }
const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)))

/** Two sliders in one. x and y go from 0 to 100, with 0,0 at the bottom left. */
export function XYPad({
  value,
  defaultValue = { x: 50, y: 50 },
  onValueChange,
  disabled,
  className,
  "aria-label": label = "Position",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: XY
  defaultValue?: XY
  onValueChange?: (value: XY) => void
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const { x, y } = value ?? inner

  function set(nextX: number, nextY: number) {
    if (disabled) return
    const next = { x: clamp(nextX), y: clamp(nextY) }
    setInner(next)
    if (next.x !== x || next.y !== y) onValueChange?.(next)
  }
  function move(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    set(((e.clientX - box.left - 20) / (box.width - 40)) * 100, 100 - ((e.clientY - box.top - 20) / (box.height - 40)) * 100)
  }

  return (
    <div
      role="slider"
      aria-roledescription="2D slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuenow={x}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${x} across, ${y} up`}
      aria-disabled={disabled}
      data-slot="xy-pad"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e)}
      onKeyDown={(e) => {
        const by = e.shiftKey ? 10 : 1
        const step = { ArrowLeft: [-by, 0], ArrowRight: [by, 0], ArrowUp: [0, by], ArrowDown: [0, -by] }[e.key]
        if (!step) return
        e.preventDefault()
        set(x + step[0], y + step[1])
      }}
      className={cn(
        "relative size-48 shrink-0 cursor-grab touch-none rounded-2xl bg-well carved select-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:cursor-grabbing aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="absolute inset-5">
        <span className="absolute -inset-y-5 w-px bg-lit/60" style={{ left: `${x}%` }} />
        <span className="absolute -inset-x-5 h-px bg-lit/60" style={{ bottom: `${y}%` }} />
        <span
          className="absolute grid size-9 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-card raised-4 before:size-2 before:rounded-full before:bg-lit"
          style={{ left: `${x}%`, bottom: `${y}%` }}
        />
      </span>
    </div>
  )
}
