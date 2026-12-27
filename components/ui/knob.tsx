"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const SWEEP = 270

/** A dial you turn. Drag around it, or use the arrow keys, Home and End. */
export function Knob({
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = 132,
  disabled,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  size?: number
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const part = (current - min) / (max - min)

  function set(next: number) {
    if (disabled) return
    const snapped = min + Math.round((next - min) / step) * step
    const clean = Number(Math.min(max, Math.max(min, snapped)).toFixed(10))
    setInner(clean)
    if (clean !== current) onValueChange?.(clean)
  }

  function turn(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left - box.width / 2
    const y = e.clientY - box.top - box.height / 2
    // 0 degrees is the bottom of the dial, where the scale has its gap.
    const degrees = (Math.atan2(-x, y) * 180) / Math.PI
    const next = ((degrees + 360) % 360) - (360 - SWEEP) / 2
    // Do not jump across the gap from one end to the other.
    if (Math.abs(next / SWEEP - part) < 0.5) set(min + (next / SWEEP) * (max - min))
  }

  const keys: Record<string, number> = {
    ArrowUp: current + step, ArrowRight: current + step,
    ArrowDown: current - step, ArrowLeft: current - step,
    PageUp: current + step * 10, PageDown: current - step * 10,
    Home: min, End: max,
  }

  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-valuenow={current}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-disabled={disabled}
      data-slot="knob"
      style={{ width: size, height: size }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        turn(e)
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && turn(e)}
      onKeyDown={(e) => {
        if (!(e.key in keys)) return
        e.preventDefault()
        set(keys[e.key])
      }}
      className={cn(
        "relative grid shrink-0 cursor-grab touch-none place-items-center rounded-full select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:cursor-grabbing aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          className={cn("absolute inset-0 before:absolute before:top-0 before:left-1/2 before:h-1.5 before:w-0.5 before:-translate-x-1/2 before:rounded-full", i / 27 <= part ? "before:bg-lit" : "before:bg-muted-foreground/35")}
          style={{ transform: `rotate(${(i / 27 - 0.5) * SWEEP}deg)` }}
        />
      ))}
      <span className="absolute inset-[12%] rounded-full bg-well carved" />
      <span className="absolute inset-[16%] rounded-full bg-card raised-6" />
      <span className="absolute inset-[16%]" style={{ transform: `rotate(${(part - 0.5) * SWEEP}deg)` }}>
        <span className="absolute top-[7%] left-1/2 h-[14%] w-1 -translate-x-1/2 rounded-full bg-lit" />
      </span>
      <span className="relative text-lg font-medium tabular-nums">{children ?? current}</span>
    </div>
  )
}
