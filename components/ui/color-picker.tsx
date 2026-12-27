"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

type HSV = [hue: number, saturation: number, value: number]

function toHsv(hex: string): HSV {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, max && d / max, max]
}

function toHex([h, s, v]: HSV) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, "0")
  }
  return `#${channel(5)}${channel(3)}${channel(1)}`.toUpperCase()
}

const clamp = (n: number) => Math.min(1, Math.max(0, n))

export function ColorPicker({
  value,
  defaultValue = "#E07A10",
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (hex: string) => void
}) {
  // HSV is kept as well as the hex, or the hue would be lost at black, white and grey.
  const [hsv, setHsv] = React.useState(() => toHsv(value ?? defaultValue))
  const [text, setText] = React.useState<string>()
  if (value && value.toUpperCase() !== toHex(hsv)) setHsv(toHsv(value))
  const hex = toHex(hsv)
  const [h, s, v] = hsv

  function set(next: HSV) {
    setHsv(next)
    setText(undefined)
    if (toHex(next) !== hex) onValueChange?.(toHex(next))
  }

  function drag(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    set([h, clamp((e.clientX - box.left) / box.width), 1 - clamp((e.clientY - box.top) / box.height)])
  }

  return (
    <div data-slot="color-picker" className={cn("grid w-60 gap-4", className)} {...props}>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Shade"
        aria-valuenow={Math.round(s * 100)}
        aria-valuetext={`${Math.round(s * 100)}% saturation, ${Math.round(v * 100)}% brightness`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          drag(e)
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && drag(e)}
        onKeyDown={(e) => {
          const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
          if (!step) return
          e.preventDefault()
          set([h, clamp(s + step[0] * 0.02), clamp(v + step[1] * 0.02)])
        }}
        className="relative h-40 cursor-crosshair touch-none rounded-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${h} 100% 50%)` }}
      >
        <span className="pointer-events-none absolute inset-0 rounded-lg carved" />
        <span
          className="pointer-events-none absolute size-5 -translate-1/2 rounded-full border-3 border-white shadow-md"
          style={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, backgroundColor: hex }}
        />
      </div>
      <input
        type="range"
        aria-label="Hue"
        min={0}
        max={359}
        value={Math.round(h)}
        onChange={(e) => set([Number(e.target.value), s, v])}
        className="h-4 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-3 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md"
        style={{ background: "linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)" }}
      />
      <div className="flex items-center gap-3">
        <span className="size-10 shrink-0 rounded-lg carved" style={{ backgroundColor: hex }} />
        <Input
          aria-label="Hex code"
          value={text ?? hex}
          spellCheck={false}
          onChange={(e) => {
            const next = e.target.value
            setText(next)
            if (/^#[0-9a-f]{6}$/i.test(next)) set(toHsv(next))
          }}
          onBlur={() => setText(undefined)}
          className="font-mono uppercase"
        />
      </div>
    </div>
  )
}
