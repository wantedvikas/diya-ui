"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const ROW = 36

/** One column that turns. Scroll it, click a row or use the arrow keys. */
export function Wheel({
  options,
  index,
  onIndexChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onScroll"> & { options: string[]; index: number; onIndexChange: (index: number) => void }) {
  const box = React.useRef<HTMLDivElement>(null)
  const row = (el: HTMLElement) => Math.min(options.length - 1, Math.max(0, Math.round(el.scrollTop / ROW)))

  React.useLayoutEffect(() => {
    if (box.current && row(box.current) !== index) box.current.scrollTop = index * ROW
  })

  return (
    <div
      ref={box}
      role="spinbutton"
      tabIndex={0}
      aria-valuenow={index}
      aria-valuemin={0}
      aria-valuemax={options.length - 1}
      aria-valuetext={options[index]}
      onScroll={(e) => {
        const next = row(e.currentTarget)
        if (next !== index) onIndexChange(next)
      }}
      onKeyDown={(e) => {
        const next = { ArrowUp: index - 1, ArrowDown: index + 1, PageUp: index - 5, PageDown: index + 5, Home: 0, End: options.length - 1 }[e.key]
        if (next === undefined) return
        e.preventDefault()
        onIndexChange(Math.min(options.length - 1, Math.max(0, next)))
      }}
      className={cn("relative h-45 w-14 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-lg py-18 [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    >
      {options.map((option, i) => (
        <div
          key={option}
          aria-hidden
          onClick={() => box.current?.scrollTo({ top: i * ROW, behavior: "smooth" })}
          style={{ opacity: [1, 0.55, 0.25][Math.abs(i - index)] ?? 0.1 }}
          className="grid h-9 cursor-pointer snap-center place-items-center text-lg font-medium tabular-nums transition-opacity select-none"
        >
          {option}
        </div>
      ))}
    </div>
  )
}

const two = (n: number) => String(n).padStart(2, "0")
const count = (n: number, from = 0, step = 1) => Array.from({ length: n }, (_, i) => two(from + i * step))

/** value is always 24 hours, such as "18:30". */
export function TimePicker({
  value,
  defaultValue = "09:00",
  onValueChange,
  hour12 = true,
  minuteStep = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  hour12?: boolean
  minuteStep?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [hour, minute] = (value ?? inner).split(":").map(Number)
  const late = hour >= 12

  function set(h: number, m: number) {
    const next = `${two(h)}:${two(m)}`
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div role="group" aria-label="Time" data-slot="time-picker" className={cn("relative inline-flex w-fit gap-1 rounded-2xl bg-well p-2 carved", className)} {...props}>
      <span aria-hidden className="absolute inset-x-2 top-1/2 h-9 -translate-y-1/2 rounded-lg bg-card raised-2" />
      {hour12 ? (
        <Wheel aria-label="Hour" options={["12", ...count(11, 1)]} index={hour % 12} onIndexChange={(i) => set(i + (late ? 12 : 0), minute)} />
      ) : (
        <Wheel aria-label="Hour" options={count(24)} index={hour} onIndexChange={(i) => set(i, minute)} />
      )}
      <span aria-hidden className="relative self-center text-lg font-medium text-muted-foreground">:</span>
      <Wheel aria-label="Minute" options={count(Math.ceil(60 / minuteStep), 0, minuteStep)} index={Math.floor(minute / minuteStep)} onIndexChange={(i) => set(hour, i * minuteStep)} />
      {hour12 && <Wheel aria-label="AM or PM" options={["AM", "PM"]} index={late ? 1 : 0} onIndexChange={(i) => set((hour % 12) + i * 12, minute)} />}
    </div>
  )
}
