"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function Clock({
  timeZone,
  label,
  size = 168,
  seconds = true,
  className,
  ...props
}: React.ComponentProps<"div"> & { timeZone?: string; label?: React.ReactNode; size?: number; seconds?: boolean }) {
  // Only the browser knows what time it is for the visitor, so the hands come after the first paint.
  const [now, setNow] = React.useState<Date>()
  React.useEffect(() => {
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const read = (date: Date) => date.toLocaleTimeString("en-GB", { timeZone, hourCycle: "h23" }).split(":").map(Number)
  const [h, m, s] = now ? read(now) : [10, 10, 0]
  const hand = (turn: number, look: string) => (
    <span aria-hidden className="absolute inset-0" style={{ transform: `rotate(${turn}deg)` }}>
      <span className={cn("absolute left-1/2 -translate-x-1/2 rounded-full", look)} />
    </span>
  )

  return (
    <div data-slot="clock" className={cn("grid w-fit justify-items-center gap-3 text-sm", className)} {...props}>
      <div
        role="img"
        aria-label={now ? now.toLocaleTimeString("en-GB", { timeZone, timeStyle: "short" }) : "Clock"}
        className="relative rounded-full bg-card p-[5%] raised-6"
        style={{ width: size, height: size }}
      >
        <div className="relative size-full rounded-full bg-well carved">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} aria-hidden className="absolute inset-0" style={{ transform: `rotate(${i * 30}deg)` }}>
              <span className={cn("absolute top-[5%] left-1/2 -translate-x-1/2 rounded-full", i % 3 ? "h-[5%] w-[1.5px] bg-muted-foreground/60" : "h-[8%] w-[2.5px] bg-foreground")} />
            </span>
          ))}
          <div className={cn("transition-opacity duration-300", !now && "opacity-0")}>
            {hand((h % 12) * 30 + m / 2, "top-[24%] h-[28%] w-[4%] bg-foreground")}
            {hand(m * 6 + s / 10, "top-[11%] h-[41%] w-[2.6%] bg-foreground")}
            {seconds && hand(s * 6, "top-[9%] h-[52%] w-[1.3%] bg-lit")}
          </div>
          <span aria-hidden className="absolute top-1/2 left-1/2 size-[7%] -translate-1/2 rounded-full bg-lit raised-1" />
        </div>
      </div>
      {label && <span className="font-medium">{label}</span>}
    </div>
  )
}
