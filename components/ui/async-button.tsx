"use client"

import * as React from "react"
import { Check, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/** Give onClick a promise. The button stays busy until it settles, so nobody can press it twice. */
export function AsyncButton({
  onClick,
  pending = "Saving",
  done = "Saved",
  failed = "Try again",
  disabled,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "onClick" | "asChild"> & {
  onClick: () => Promise<unknown>
  pending?: React.ReactNode
  done?: React.ReactNode
  failed?: React.ReactNode
}) {
  const [state, setState] = React.useState<"idle" | "pending" | "done" | "failed">("idle")

  React.useEffect(() => {
    if (state !== "done") return
    const timer = setTimeout(() => setState("idle"), 1800)
    return () => clearTimeout(timer)
  }, [state])

  async function run() {
    if (state === "pending") return
    setState("pending")
    try {
      await onClick()
      setState("done")
    } catch {
      setState("failed")
    }
  }

  return (
    <Button
      data-slot="async-button"
      data-state={state}
      aria-disabled={state === "pending" || undefined}
      disabled={disabled}
      onClick={run}
      {...props}
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">
        {state === "idle" && children}
        {state === "pending" && <><Spinner aria-hidden className="size-4 text-current" /> {pending}</>}
        {state === "done" && <><Check className="animate-spring-in" /> {done}</>}
        {state === "failed" && <><RotateCcw /> {failed}</>}
      </span>
    </Button>
  )
}
