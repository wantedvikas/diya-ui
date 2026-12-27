"use client"

import * as React from "react"
import { Check } from "lucide-react"
import type { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/** Runs only after it has been held down, for things that cannot be undone. */
export function HoldButton({
  onConfirm,
  duration = 1200,
  done = "Done",
  variant,
  size,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { onConfirm?: () => void; duration?: number; done?: React.ReactNode }) {
  const [state, setState] = React.useState<"idle" | "holding" | "done">("idle")
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  function finish() {
    clearTimeout(timer.current)
    setState("done")
    onConfirm?.()
    timer.current = window.setTimeout(() => setState("idle"), 1600)
  }
  function start() {
    if (state !== "idle") return
    setState("holding")
    timer.current = window.setTimeout(finish, duration)
  }
  function stop() {
    if (state !== "holding") return
    clearTimeout(timer.current)
    setState("idle")
  }

  const label = state === "done" ? <><Check />{done}</> : children
  return (
    <button
      type="button"
      data-slot="hold-button"
      data-state={state}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onBlur={stop}
      onKeyDown={(e) => {
        if (e.key !== " " && e.key !== "Enter") return
        e.preventDefault()
        if (!e.repeat) start()
      }}
      onKeyUp={(e) => {
        if (e.key !== " " && e.key !== "Enter") return
        e.preventDefault()
        stop()
      }}
      // Screen readers click without pressing anything, so they have no way to hold.
      onClick={(e) => e.detail === 0 && state === "idle" && finish()}
      className={cn(buttonVariants({ variant, size }), "relative touch-none overflow-hidden select-none", className)}
      {...props}
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">{label}</span>
      <span
        aria-hidden
        style={{ transitionDuration: state === "holding" ? `${duration}ms` : undefined }}
        className={cn(
          "absolute inset-0 inline-flex items-center justify-center gap-2 bg-lit text-lit-foreground transition-[clip-path] duration-200 ease-linear",
          state === "idle" ? "[clip-path:inset(0_100%_0_0)]" : "[clip-path:inset(0)]"
        )}
      >
        {label}
      </span>
    </button>
  )
}
