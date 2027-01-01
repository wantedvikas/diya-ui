"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const spot = (dot: number) => ({ x: ((dot - 1) % 3) * 100 + 50, y: Math.floor((dot - 1) / 3) * 100 + 50 })

/** Drag over the dots. With a keyboard: arrows move, Space adds a dot, Enter ends the pattern. */
export function PatternLock({
  onComplete,
  state = "idle",
  minLength = 4,
  disabled,
  "aria-label": label = "Pattern",
  className,
  ...props
}: React.ComponentProps<"div"> & { onComplete: (pattern: number[]) => void; state?: "idle" | "right" | "wrong"; minLength?: number; disabled?: boolean }) {
  const [path, setPath] = React.useState<number[]>([])
  const [finger, setFinger] = React.useState<{ x: number; y: number }>()
  const [live, setLive] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)

  /** A straight line over a free dot takes that dot along. */
  function join(list: number[], dot: number) {
    if (list.includes(dot)) return list
    const last = list.at(-1)
    if (last === undefined) return [dot]
    const a = spot(last)
    const b = spot(dot)
    const middle = (last + dot) / 2
    const between = Math.abs(a.x - b.x) % 200 === 0 && Math.abs(a.y - b.y) % 200 === 0 && !list.includes(middle)
    return between ? [...list, middle, dot] : [...list, dot]
  }

  function finish() {
    setLive(false)
    setFinger(undefined)
    if (path.length >= minLength) onComplete(path)
    else setPath([])
  }

  function follow(e: React.PointerEvent, from: number[]) {
    const area = box.current!.getBoundingClientRect()
    const x = ((e.clientX - area.left) / area.width) * 300
    const y = ((e.clientY - area.top) / area.height) * 300
    setFinger({ x, y })
    const hit = [1, 2, 3, 4, 5, 6, 7, 8, 9].find((d) => Math.hypot(spot(d).x - x, spot(d).y - y) < 34)
    setPath(hit ? join(from, hit) : from)
  }

  const color = live || state === "idle" ? "var(--lit)" : state === "right" ? "var(--success)" : "var(--destructive)"
  const points = [...path.map(spot), ...(live && finger && path.length ? [finger] : [])]

  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      data-slot="pattern-lock"
      onPointerDown={(e) => {
        if (disabled) return
        e.currentTarget.setPointerCapture(e.pointerId)
        setLive(true)
        follow(e, [])
      }}
      onPointerMove={(e) => live && e.currentTarget.hasPointerCapture(e.pointerId) && follow(e, path)}
      onPointerUp={() => live && finish()}
      onPointerCancel={() => {
        setLive(false)
        setPath([])
      }}
      className={cn("relative aspect-square w-full max-w-60 touch-none rounded-2xl bg-well carved select-none", disabled && "opacity-50", className)}
      {...props}
    >
      <svg viewBox="0 0 300 300" aria-hidden className="pointer-events-none absolute inset-0 size-full">
        <polyline points={points.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="relative grid size-full grid-cols-3 grid-rows-3 place-items-center">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((dot) => {
          const on = path.includes(dot)
          return (
            <button
              key={dot}
              type="button"
              disabled={disabled}
              aria-label={`Dot ${dot}`}
              aria-pressed={on}
              tabIndex={dot === 1 ? 0 : -1}
              onKeyDown={(e) => {
                const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key]
                if (step) {
                  const next = dot + step
                  const stays = Math.abs(step) === 3 || Math.ceil(next / 3) === Math.ceil(dot / 3)
                  if (stays) box.current?.querySelectorAll("button")[next - 1]?.focus()
                } else if (e.key === " ") {
                  setPath(live ? join(path, dot) : [dot])
                  setLive(true)
                } else if (e.key === "Enter" && live) finish()
                else return
                e.preventDefault()
              }}
              className="pointer-events-none grid size-11 place-items-center rounded-full bg-card raised-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className={cn("rounded-full transition-[width,height,background-color] duration-150", on ? "size-4" : "size-2 bg-muted-foreground/50")} style={on ? { backgroundColor: color } : undefined} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
