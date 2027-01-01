"use client"

import * as React from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

export function StoryViewer({
  stories,
  duration = 5,
  onEnd,
  "aria-label": label = "Stories",
  className,
  ...props
}: React.ComponentProps<"section"> & { stories: { src: string; alt: string; title?: React.ReactNode }[]; duration?: number; onEnd?: () => void }) {
  const [at, setAt] = React.useState(0)
  const [part, setPart] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const pressed = React.useRef(0)
  const end = React.useRef(onEnd)
  const last = at === stories.length - 1
  const over = last && part >= 1
  const still = paused || held || over

  React.useEffect(() => {
    end.current = onEnd
  })
  // Nothing moves on by itself for people who ask for less motion.
  React.useEffect(() => setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches), [])

  React.useEffect(() => {
    if (still) return
    let before = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      // A tab in the background gives one very long frame.
      const step = Math.min(100, now - before) / (duration * 1000)
      before = now
      setPart((p) => Math.min(1, p + step))
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [still, duration])

  React.useEffect(() => {
    if (part < 1) return
    if (last) end.current?.()
    else go(at + 1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part >= 1])

  function go(to: number) {
    setAt(Math.min(stories.length - 1, Math.max(0, to)))
    setPart(0)
  }

  const side = (by: 1 | -1, name: string, place: string) => (
    <button
      type="button"
      aria-label={name}
      onPointerDown={(e) => {
        pressed.current = e.timeStamp
        setHeld(true)
      }}
      onPointerUp={() => setHeld(false)}
      onPointerLeave={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onClick={(e) => {
        // A long press was a pause, not a tap. detail is 0 when it came from the keyboard.
        if (e.detail && e.timeStamp - pressed.current > 300) return
        go(at + by)
      }}
      onContextMenu={(e) => e.preventDefault()}
      className={cn("absolute inset-y-0 cursor-pointer rounded-2xl select-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white", place)}
    />
  )
  const story = stories[at]

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      data-slot="story-viewer"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(at + 1)
        if (e.key === "ArrowLeft") go(at - 1)
      }}
      className={cn("relative aspect-9/16 w-full max-w-64 overflow-hidden rounded-2xl bg-well text-white raised-6", className)}
      {...props}
    >
      <img key={story.src} src={story.src} alt={story.alt} draggable={false} className="absolute inset-0 size-full animate-fade-in object-cover select-none" />
      {side(-1, "Previous", "left-0 w-1/3")}
      {side(1, "Next", "right-0 w-2/3")}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center gap-2.5">
        <div aria-hidden className="flex flex-1 gap-1">
          {stories.map(({ src }, i) => (
            <span key={src} className="h-1 flex-1 overflow-hidden rounded-full bg-black/35">
              <span className="block h-full rounded-full bg-white" style={{ width: `${(i < at ? 1 : i === at ? part : 0) * 100}%` }} />
            </span>
          ))}
        </div>
        <button
          type="button"
          aria-label={over ? "Play again" : paused ? "Play" : "Pause"}
          onClick={() => {
            if (over) go(0)
            setPaused(over ? false : !paused)
          }}
          className="pointer-events-auto grid size-8 cursor-pointer place-items-center rounded-full bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
        >
          {paused || over ? <Play className="size-3.5 translate-x-px fill-current" /> : <Pause className="size-3.5 fill-current" />}
        </button>
      </div>
      {story.title && <p aria-live="polite" className="pointer-events-none absolute bottom-4 left-4 max-w-[80%] rounded-lg bg-black/55 px-3 py-1.5 text-sm font-medium">{story.title}</p>}
    </section>
  )
}
