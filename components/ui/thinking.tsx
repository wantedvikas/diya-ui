"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

export function Thinking({
  busy = false,
  seconds: saved,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { busy?: boolean; seconds?: number }) {
  const [open, setOpen] = React.useState(busy)
  const [counted, setCounted] = React.useState(0)
  const [was, setWas] = React.useState(busy)
  const id = React.useId()
  // Opens when the work starts and folds when it ends. In between it stays as the person left it.
  if (was !== busy) {
    setWas(busy)
    setOpen(busy)
    if (busy) setCounted(0)
  }

  React.useEffect(() => {
    if (!busy) return
    const start = Date.now()
    const timer = setInterval(() => setCounted(Math.floor((Date.now() - start) / 1000)), 250)
    return () => clearInterval(timer)
  }, [busy])

  const seconds = saved ?? counted
  return (
    <div data-slot="thinking" data-busy={busy || undefined} className={cn("w-full text-sm", className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex cursor-pointer items-center gap-2.5 rounded-lg py-1 pr-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span aria-hidden className={cn("size-2.5 rounded-full", busy ? "animate-pulse bg-lit motion-reduce:animate-none" : "bg-well carved")} />
        <span>{busy ? "Thinking" : "Thought"}{seconds > 0 && <span className="font-normal text-muted-foreground tabular-nums"> {busy ? "" : "for "}{seconds} s</span>}</span>
        <ChevronDown aria-hidden className={cn("size-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden">
          <div className="mt-2.5 ml-1 grid gap-2.5 border-l pl-5 text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function ThinkingStep({ state = "done", className, children, ...props }: React.ComponentProps<"div"> & { state?: "done" | "busy" }) {
  return (
    <div data-slot="thinking-step" className={cn("flex animate-fade-in items-start gap-2.5", state === "busy" && "text-foreground", className)} {...props}>
      {state === "done" ? (
        <Check role="img" aria-label="Done" className="mt-0.5 size-4 shrink-0" />
      ) : (
        <span role="img" aria-label="Working" className="mt-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-border border-t-lit" />
      )}
      <span>{children}</span>
    </div>
  )
}
