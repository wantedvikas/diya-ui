"use client"

import * as React from "react"
import { Play } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export type Curve = [x1: number, y1: number, x2: number, y2: number]

// The picture shows 0 to 1 across and -0.5 to 1.5 up, so curves can overshoot.
const X = (x: number) => 20 + x * 200
const Y = (y: number) => 220 - (y + 0.5) * 100
const round = (n: number) => Math.round(n * 100) / 100

export function CurveEditor({
  value,
  defaultValue = [0.3, 1.1, 0.4, 1],
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & { value?: Curve; defaultValue?: Curve; onValueChange?: (value: Curve) => void }) {
  const [inner, setInner] = React.useState(defaultValue)
  const [far, setFar] = React.useState(false)
  const svg = React.useRef<SVGSVGElement>(null)
  const [x1, y1, x2, y2] = value ?? inner
  const css = `cubic-bezier(${[x1, y1, x2, y2].join(", ")})`

  function set(which: 0 | 1, x: number, y: number) {
    const at = [round(Math.min(1, Math.max(0, x))), round(Math.min(1.5, Math.max(-0.5, y)))]
    const next = (which ? [x1, y1, ...at] : [...at, x2, y2]) as Curve
    setInner(next)
    onValueChange?.(next)
  }

  const handle = (which: 0 | 1, x: number, y: number) => (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`Handle ${which + 1}`}
      aria-valuenow={x}
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuetext={`${x} across, ${y} up`}
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
        const box = svg.current!.getBoundingClientRect()
        const scale = 240 / box.width
        set(which, ((e.clientX - box.left) * scale - 20) / 200, (220 - (e.clientY - box.top) * scale) / 100 - 0.5)
      }}
      onKeyDown={(e) => {
        const step = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, 0.02], ArrowDown: [0, -0.02] }[e.key]
        if (!step) return
        e.preventDefault()
        set(which, x + step[0], y + step[1])
      }}
      className="group cursor-grab touch-none outline-none active:cursor-grabbing"
    >
      <circle cx={X(x)} cy={Y(y)} r={20} fill="transparent" />
      <circle cx={X(x)} cy={Y(y)} r={9} fill="var(--knob)" stroke="var(--rim)" className="group-focus-visible:stroke-ring group-focus-visible:stroke-2" />
      <circle cx={X(x)} cy={Y(y)} r={3.5} fill="var(--lit)" />
    </g>
  )

  return (
    <div data-slot="curve-editor" className={cn("grid w-full max-w-64 gap-4", className)} {...props}>
      <div className="rounded-xl bg-well carved">
        <svg ref={svg} viewBox="0 0 240 240" className="block w-full">
          <path d={`M20,${Y(0)}H220M20,${Y(1)}H220`} stroke="var(--border)" strokeDasharray="3 4" />
          <path d={`M${X(0)},${Y(0)}L${X(x1)},${Y(y1)}M${X(1)},${Y(1)}L${X(x2)},${Y(y2)}`} stroke="var(--muted-foreground)" strokeWidth={1.5} />
          <path d={`M${X(0)},${Y(0)}C${X(x1)},${Y(y1)} ${X(x2)},${Y(y2)} ${X(1)},${Y(1)}`} fill="none" stroke="var(--lit)" strokeWidth={4} strokeLinecap="round" />
          {handle(0, x1, y1)}
          {handle(1, x2, y2)}
        </svg>
      </div>
      <div className="flex items-center gap-3">
        <div aria-hidden className="relative h-8 flex-1 rounded-full bg-well carved">
          <span className="absolute top-1 size-6 rounded-full bg-card raised-2" style={{ left: far ? "calc(100% - 28px)" : 4, transition: `left 900ms ${css}` }} />
        </div>
        <Button size="icon-sm" aria-label="Play" onClick={() => setFar(!far)}><Play className="fill-current" /></Button>
      </div>
      <code className="text-center font-mono text-xs text-muted-foreground">{css}</code>
    </div>
  )
}
