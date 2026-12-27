"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const two = (n: number) => String(n).padStart(2, "0")

/** One card of a flip clock. It turns over when value changes. */
export function FlipCard({ value, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { value: string }) {
  const [[before, now], setPair] = React.useState([value, value])
  if (now !== value) setPair([now, value])

  const half = "absolute inset-x-0 h-1/2 overflow-hidden bg-card backface-hidden"
  const top = cn(half, "top-0 rounded-t-xl border-b border-rim")
  const bottom = cn(half, "bottom-0 rounded-b-xl")
  const upper = "absolute inset-x-0 top-0 grid h-[200%] place-items-center"
  const lower = "absolute inset-x-0 bottom-0 grid h-[200%] place-items-center"
  return (
    <span data-slot="flip-card" className={cn("relative inline-grid h-16 min-w-13 place-items-center rounded-xl bg-card px-2 text-3xl sm:h-20 sm:min-w-17 sm:px-3 sm:text-4xl font-semibold tabular-nums raised-4 perspective-midrange", className)} {...props}>
      <span className="invisible">{value}</span>
      <span aria-hidden className={top}><span className={upper}>{value}</span></span>
      <span aria-hidden className={bottom}><span className={lower}>{before}</span></span>
      {/* The two flaps: the old top falls, then the new bottom lands. They rest at the end of the turn. */}
      <span key={`${value}a`} aria-hidden className={cn(top, "origin-bottom -rotate-x-90 animate-flip-top")}><span className={upper}>{before}</span></span>
      <span key={`${value}b`} aria-hidden className={cn(bottom, "origin-top animate-flip-bottom")}><span className={lower}>{value}</span></span>
    </span>
  )
}

/** Time left until a moment. Pass a time with its zone, such as "2028-01-01T00:00:00+05:30". */
export function Countdown({
  to,
  onEnd,
  labels = ["Days", "Hours", "Minutes", "Seconds"],
  className,
  ...props
}: React.ComponentProps<"div"> & { to: string | number; onEnd?: () => void; labels?: [string, string, string, string] }) {
  const [left, setLeft] = React.useState(0)
  const end = React.useEffectEvent(() => onEnd?.())

  // The clock is only read in the browser, so the page can be built ahead of time.
  React.useEffect(() => {
    const target = new Date(to).getTime()
    let timer = 0
    function tick() {
      const ms = target - Date.now()
      setLeft(Math.max(0, Math.ceil(ms / 1000)))
      if (ms <= 0) return end()
      // Wake up just after the next full second, so no second is skipped or shown twice.
      timer = window.setTimeout(tick, (ms % 1000) + 5)
    }
    timer = window.setTimeout(tick)
    return () => clearTimeout(timer)
  }, [to])

  const parts = [String(Math.floor(left / 86400)), two(Math.floor(left / 3600) % 24), two(Math.floor(left / 60) % 60), two(left % 60)]
  return (
    <div role="timer" data-slot="countdown" className={cn("flex flex-wrap justify-center gap-2 sm:gap-3", className)} {...props}>
      {parts.map((part, i) => (
        <div key={i} className="grid justify-items-center gap-2.5">
          <FlipCard value={i ? part : two(Number(part))} />
          <span className="text-[13px] text-muted-foreground">{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}
