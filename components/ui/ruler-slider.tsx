"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const GAP = 10

export function RulerSlider({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit,
  "aria-label": label = "Value",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? min)
  const ruler = React.useRef<HTMLDivElement>(null)
  const grab = React.useRef<{ x: number; left: number }>(undefined)
  const current = value ?? inner
  const last = Math.round((max - min) / step)
  const index = Math.round((current - min) / step)
  const at = (i: number) => Number((min + i * step).toFixed(6))
  const mark = (el: HTMLElement) => Math.min(last, Math.max(0, Math.round(el.scrollLeft / GAP)))

  React.useLayoutEffect(() => {
    if (ruler.current && mark(ruler.current) !== index) ruler.current.scrollLeft = index * GAP
  })

  function set(i: number) {
    const next = at(Math.min(last, Math.max(0, i)))
    if (next === current) return
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="ruler-slider" className={cn("grid w-full grid-cols-[minmax(0,1fr)] justify-items-center gap-4", className)} {...props}>
      <p aria-hidden className="text-4xl font-semibold tabular-nums">
        {current}
        {unit && <span className="ml-1.5 text-base font-normal text-muted-foreground">{unit}</span>}
      </p>
      <div className="relative w-full overflow-hidden rounded-xl bg-well carved">
        <div
          ref={ruler}
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-valuetext={unit && `${current} ${unit}`}
          onScroll={(e) => set(mark(e.currentTarget))}
          // Fingers scroll it by themselves, a mouse drags it.
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return
            e.currentTarget.setPointerCapture(e.pointerId)
            grab.current = { x: e.clientX, left: e.currentTarget.scrollLeft }
          }}
          onPointerMove={(e) => grab.current && (e.currentTarget.scrollLeft = grab.current.left + grab.current.x - e.clientX)}
          onPointerUp={() => (grab.current = undefined)}
          onPointerCancel={() => (grab.current = undefined)}
          onKeyDown={(e) => {
            const next = { ArrowLeft: index - 1, ArrowDown: index - 1, ArrowRight: index + 1, ArrowUp: index + 1, PageDown: index - 10, PageUp: index + 10, Home: 0, End: last }[e.key]
            if (next === undefined) return
            e.preventDefault()
            set(next)
          }}
          className="flex h-20 cursor-grab overflow-x-auto overscroll-x-contain rounded-xl px-[50%] [scrollbar-width:none] select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
        >
          <div className="relative shrink-0" style={{ width: last * GAP }}>
            {Array.from({ length: last + 1 }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className={cn("absolute top-0 w-px -translate-x-1/2", i % 10 === 0 ? "h-8 bg-foreground/70" : i % 5 === 0 ? "h-6 bg-muted-foreground/70" : "h-4 bg-muted-foreground/45")}
                style={{ left: i * GAP }}
              >
                {i % 10 === 0 && <span className="absolute top-10 left-1/2 -translate-x-1/2 text-xs text-muted-foreground tabular-nums">{at(i)}</span>}
              </span>
            ))}
          </div>
        </div>
        <span aria-hidden className="pointer-events-none absolute top-0 left-1/2 h-11 w-1 -translate-x-1/2 rounded-b-full bg-lit raised-1" />
      </div>
    </div>
  )
}
