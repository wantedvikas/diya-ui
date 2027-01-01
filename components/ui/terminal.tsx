"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Starts once it is on screen. People who ask for less motion see everything at once. */
export function Terminal({
  lines,
  title = "Terminal",
  speed = 38,
  className,
  ...props
}: React.ComponentProps<"div"> & { lines: { type: "in" | "out"; text: string }[]; title?: string; speed?: number }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState({ line: -1, letter: 0 })
  const done = at.line >= lines.length
  const typing = lines[at.line]?.type === "in"

  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAt({ line: lines.length, letter: 0 })
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watch.disconnect()
      setAt({ line: 0, letter: 0 })
    })
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [lines.length])

  React.useEffect(() => {
    if (at.line < 0 || done) return
    const { type, text } = lines[at.line]
    const end = type === "out" || at.letter >= text.length
    const timer = setTimeout(
      () => setAt(end ? { line: at.line + 1, letter: 0 } : { ...at, letter: at.letter + 1 }),
      type === "out" ? 110 : end ? 420 : speed
    )
    return () => clearTimeout(timer)
  }, [at, done, lines, speed])

  return (
    <div ref={box} data-slot="terminal" className={cn("w-full overflow-hidden rounded-2xl bg-card raised-4", className)} {...props}>
      <div className="flex h-11 items-center justify-between pr-1.5 pl-4 text-[13px] font-medium text-muted-foreground">
        {title}
        <Button size="icon-sm" variant="ghost" aria-label="Play again" disabled={!done} onClick={() => setAt({ line: 0, letter: 0 })}><RotateCcw /></Button>
      </div>
      <div className="mx-1.5 mb-1.5 overflow-x-auto rounded-xl bg-well p-4 font-mono text-[13px] leading-relaxed carved">
        {/* All lines are always there, so the box does not grow and a screen reader gets the whole text. */}
        {lines.map(({ type, text }, i) => {
          const now = i === at.line && typing
          return (
            <p key={i} className={cn("whitespace-pre", type === "out" && "text-muted-foreground", i > at.line && "opacity-0")}>
              {type === "in" && <span aria-hidden className="text-lit select-none">$ </span>}
              {now ? <>{text.slice(0, at.letter)}<span aria-hidden className="inline-block h-[1.1em] w-[1ch] translate-y-[0.2em] bg-foreground" /><span className="opacity-0">{text.slice(at.letter)}</span></> : text || " "}
            </p>
          )
        })}
      </div>
    </div>
  )
}
