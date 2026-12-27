"use client"

import * as React from "react"
import { Eraser, Undo2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type Point = readonly [number, number]
const r = (n: number) => Math.round(n * 10) / 10

/** Curves through the middle of each pair of points, so the line has no corners. */
function line(points: Point[]) {
  const [x, y] = points[0]
  if (points.length < 3) return `M${r(x)} ${r(y)}L${r(points.at(-1)![0])} ${r(points.at(-1)![1] + 0.1)}`
  const curves = points.slice(1, -1).map(([a, b], i) => `Q${r(a)} ${r(b)} ${r((a + points[i + 2][0]) / 2)} ${r((b + points[i + 2][1]) / 2)}`)
  return `M${r(x)} ${r(y)}${curves.join("")}`
}

/** Draw a signature. You get SVG path data, one string per stroke, so it stays sharp at any size. */
export function SignaturePad({
  defaultValue = [],
  onValueChange,
  disabled,
  className,
  "aria-label": label = "Signature",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  defaultValue?: string[]
  onValueChange?: (strokes: string[]) => void
  disabled?: boolean
}) {
  const [strokes, setStrokes] = React.useState(defaultValue)
  const [live, setLive] = React.useState<Point[]>([])

  function save(next: string[]) {
    setStrokes(next)
    onValueChange?.(next)
  }
  function add(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    // Fast pens and mice report several points per frame.
    const events = e.nativeEvent.getCoalescedEvents?.() ?? []
    const points = (events.length ? events : [e]).map((p) => [p.clientX - box.left, p.clientY - box.top] as const)
    setLive((old) => [...old, ...points])
  }
  function end() {
    if (live.length) save([...strokes, line(live)])
    setLive([])
  }

  return (
    <div role="group" aria-label={label} data-slot="signature-pad" className={cn("relative h-48 w-full overflow-hidden rounded-2xl bg-well carved", disabled && "opacity-50", className)} {...props}>
      <div aria-hidden className="absolute inset-x-6 bottom-12 border-t border-muted-foreground/40" />
      <svg
        role="img"
        aria-label={strokes.length ? "Signed" : "Not signed yet"}
        onPointerDown={(e) => {
          if (disabled || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          add(e)
        }}
        onPointerMove={(e) => live.length > 0 && add(e)}
        onPointerUp={end}
        onPointerCancel={end}
        className={cn("relative size-full touch-none", !disabled && "cursor-crosshair")}
      >
        <g fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, i) => <path key={i} d={d} />)}
          {live.length > 0 && <path d={line(live)} />}
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-x-6 bottom-2.5 flex items-center justify-between text-[13px] text-muted-foreground">
        {strokes.length || live.length ? <span /> : <span>Sign above the line</span>}
        <span className="pointer-events-auto flex gap-1">
          <Button size="icon-sm" variant="ghost" aria-label="Undo last stroke" disabled={disabled || !strokes.length} onClick={() => save(strokes.slice(0, -1))}>
            <Undo2 />
          </Button>
          <Button size="icon-sm" variant="ghost" aria-label="Clear" disabled={disabled || !strokes.length} onClick={() => save([])}>
            <Eraser />
          </Button>
        </span>
      </div>
    </div>
  )
}
