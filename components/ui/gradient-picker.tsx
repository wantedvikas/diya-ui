"use client"

import * as React from "react"
import { Plus, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ColorPicker } from "@/components/ui/color-picker"
import { Slider } from "@/components/ui/slider"

export type Gradient = { angle: number; stops: { color: string; at: number }[] }

export function toCss({ angle, stops }: Gradient) {
  const sorted = [...stops].sort((a, b) => a.at - b.at)
  return `linear-gradient(${angle}deg, ${sorted.map((s) => `${s.color} ${s.at}%`).join(", ")})`
}

const start: Gradient = { angle: 90, stops: [{ color: "#0E6B57", at: 0 }, { color: "#FFB238", at: 100 }] }

export function GradientPicker({
  value,
  defaultValue = start,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: Gradient
  defaultValue?: Gradient
  onValueChange?: (value: Gradient) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [active, setActive] = React.useState(0)
  const bar = React.useRef<HTMLDivElement>(null)
  const current = value ?? inner
  const stop = current.stops[Math.min(active, current.stops.length - 1)]

  function change(next: Partial<Gradient>) {
    const merged = { ...current, ...next }
    setInner(merged)
    onValueChange?.(merged)
  }
  const edit = (i: number, next: Partial<Gradient["stops"][number]>) =>
    change({ stops: current.stops.map((s, n) => (n === i ? { ...s, ...next } : s)) })
  const move = (i: number, at: number) => edit(i, { at: Math.round(Math.min(100, Math.max(0, at))) })

  return (
    <div data-slot="gradient-picker" className={cn("grid w-60 gap-5", className)} {...props}>
      <div className="h-24 rounded-lg carved" style={{ backgroundImage: toCss(current) }} />
      <div ref={bar} className="relative mx-2.5 h-4 rounded-full" style={{ backgroundImage: toCss({ ...current, angle: 90 }) }}>
        {current.stops.map((s, i) => (
          <button
            key={i}
            type="button"
            role="slider"
            aria-label={`Stop ${i + 1}`}
            aria-valuenow={s.at}
            aria-valuemin={0}
            aria-valuemax={100}
            onPointerDown={(e) => {
              setActive(i)
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId) || !bar.current) return
              const box = bar.current.getBoundingClientRect()
              move(i, ((e.clientX - box.left) / box.width) * 100)
            }}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") move(i, s.at - 1)
              if (e.key === "ArrowRight") move(i, s.at + 1)
            }}
            className={cn(
              "absolute top-1/2 size-6 -translate-1/2 cursor-grab touch-none rounded-full border-3 border-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              i === active && "z-10 scale-125"
            )}
            style={{ left: `${s.at}%`, backgroundColor: s.color }}
          />
        ))}
      </div>
      <ColorPicker className="w-full" value={stop.color} onValueChange={(color) => edit(active, { color })} />
      <div className="flex items-center gap-3 text-sm">
        <Slider aria-label="Angle" min={0} max={360} value={[current.angle]} onValueChange={([angle]) => change({ angle })} />
        <span className="w-11 shrink-0 text-right tabular-nums">{current.angle}°</span>
      </div>
      <div className="flex gap-3">
        <Button
          size="sm"
          className="flex-1"
          disabled={current.stops.length >= 6}
          onClick={() => {
            change({ stops: [...current.stops, { color: stop.color, at: 50 }] })
            setActive(current.stops.length)
          }}
        >
          <Plus /> Add stop
        </Button>
        <Button
          size="icon-sm"
          aria-label="Remove stop"
          disabled={current.stops.length <= 2}
          onClick={() => {
            change({ stops: current.stops.filter((_, n) => n !== active) })
            setActive(0)
          }}
        >
          <Trash2 />
        </Button>
      </div>
    </div>
  )
}
