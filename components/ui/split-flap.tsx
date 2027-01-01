"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const signs = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-.,/&+₹"
const SPEED = 90 // milliseconds per letter

function Half({ sign, top, className, style }: { sign: string; top: boolean; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={cn("absolute inset-x-0 h-1/2 overflow-hidden bg-card", top ? "top-0 origin-bottom rounded-t-[inherit] border-b border-rim" : "bottom-0 origin-top rounded-b-[inherit]", className)} style={style}>
      <span className={cn("absolute inset-x-0 grid h-[200%] place-items-center", top ? "top-0" : "bottom-0")}>{sign}</span>
    </span>
  )
}

function Flap({ to, delay }: { to: string; delay: number }) {
  const [now, setNow] = React.useState({ sign: to, old: to })

  React.useEffect(() => {
    if (now.sign === to) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !signs.includes(to)) return setNow({ sign: to, old: to })
    const timer = setTimeout(
      () => setNow(({ sign }) => ({ old: sign, sign: signs[(signs.indexOf(sign) + 1) % signs.length] })),
      now.sign === now.old ? delay : SPEED
    )
    return () => clearTimeout(timer)
  }, [now, to, delay])

  const turning = now.sign !== now.old
  const time = { animationDuration: `${SPEED / 2}ms` }
  return (
    <span className="relative block h-[1.5em] w-[1em] rounded-[0.16em] bg-card raised-2 perspective-[200px]">
      <Half sign={now.sign} top />
      <Half sign={turning ? now.old : now.sign} top={false} />
      {turning && (
        <React.Fragment key={now.sign}>
          <Half sign={now.old} top className="animate-flip-top" style={{ ...time, animationFillMode: "forwards" }} />
          <Half sign={now.sign} top={false} className="animate-flip-bottom" style={{ ...time, animationDelay: `${SPEED / 2}ms`, animationFillMode: "both" }} />
        </React.Fragment>
      )}
    </span>
  )
}

/** Set the size with a text class, such as text-4xl. */
export function SplitFlap({ value, length = value.length, className, ...props }: React.ComponentProps<"div"> & { value: string; length?: number }) {
  const text = value.toUpperCase().slice(0, length).padEnd(length)
  return (
    <div data-slot="split-flap" className={cn("w-fit text-2xl font-semibold", className)} {...props}>
      <span aria-live="polite" className="sr-only">{value}</span>
      <span aria-hidden className="flex gap-[0.12em]">
        {[...text].map((sign, i) => <Flap key={i} to={sign} delay={i * 35} />)}
      </span>
    </div>
  )
}
