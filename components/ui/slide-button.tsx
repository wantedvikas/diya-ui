"use client"

import * as React from "react"
import { Check, ChevronsRight } from "lucide-react"

import { cn } from "@/lib/utils"

/** Drag the key to the end to confirm. Letting go early sends it back. */
export function SlideButton({
  onConfirm,
  done = "Confirmed",
  disabled,
  className,
  children = "Slide to confirm",
  "aria-label": label,
  ...props
}: React.ComponentProps<"div"> & { onConfirm?: () => void; done?: React.ReactNode; disabled?: boolean }) {
  const track = React.useRef<HTMLDivElement>(null)
  const grab = React.useRef(0)
  const timer = React.useRef<number>(undefined)
  const [part, setPart] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [confirmed, setConfirmed] = React.useState(false)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const room = () => (track.current?.clientWidth ?? 0) - 48
  function finish() {
    setPart(1)
    setConfirmed(true)
    onConfirm?.()
    timer.current = window.setTimeout(() => {
      setConfirmed(false)
      setPart(0)
    }, 1600)
  }
  function release() {
    setDragging(false)
    if (part > 0.95) finish()
    else setPart(0)
  }

  const left = `calc(4px + ${part} * (100% - 48px))`
  const glide = dragging ? "" : "transition-[left,width] duration-250 ease-spring"
  return (
    <div
      ref={track}
      data-slot="slide-button"
      className={cn("relative h-12 w-full max-w-xs rounded-xl bg-well carved select-none", disabled && "opacity-50", className)}
      {...props}
    >
      <span className="absolute inset-0 grid place-items-center pr-3 pl-13 text-sm font-medium text-muted-foreground" style={{ opacity: 1 - part * 1.6 }}>
        {children}
      </span>
      <span
        aria-hidden
        className={cn("absolute inset-y-1 left-1 rounded-lg bg-lit", glide)}
        style={{ width: `calc(40px + ${part} * (100% - 48px))`, opacity: part ? 1 : 0 }}
      />
      <span aria-live="polite" className={cn("absolute inset-0 grid place-items-center pr-13 pl-3 text-sm font-medium text-lit-foreground", !confirmed && "sr-only")}>
        {confirmed && done}
      </span>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label ?? (typeof children === "string" ? children : "Slide to confirm")}
        aria-valuenow={Math.round(part * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-disabled={disabled}
        onPointerDown={(e) => {
          if (disabled || confirmed) return
          e.currentTarget.setPointerCapture(e.pointerId)
          grab.current = e.clientX - part * room()
          setDragging(true)
        }}
        onPointerMove={(e) => dragging && setPart(Math.min(1, Math.max(0, (e.clientX - grab.current) / room())))}
        onPointerUp={() => dragging && release()}
        onPointerCancel={() => dragging && (setDragging(false), setPart(0))}
        onKeyDown={(e) => {
          if (disabled || confirmed) return
          const next = { ArrowRight: part + 0.25, ArrowUp: part + 0.25, ArrowLeft: part - 0.25, ArrowDown: part - 0.25, Home: 0, End: 1 }[e.key]
          if (next === undefined) return
          e.preventDefault()
          if (next >= 1) finish()
          else setPart(Math.max(0, next))
        }}
        onBlur={() => !confirmed && setPart(0)}
        style={{ left }}
        className={cn(
          "absolute top-1 grid size-10 cursor-grab touch-none place-items-center rounded-lg bg-card raised-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:cursor-grabbing [&_svg]:size-4.5",
          glide
        )}
      >
        {confirmed ? <Check className="text-lit" /> : <ChevronsRight />}
      </div>
    </div>
  )
}
