import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export function Stepper({
  steps,
  current,
  orientation = "horizontal",
  className,
  ...props
}: React.ComponentProps<"ol"> & {
  steps: { title: string; description?: string }[]
  current: number
  orientation?: "horizontal" | "vertical"
}) {
  const row = orientation === "horizontal"
  return (
    <ol data-slot="stepper" className={cn("flex w-full", row ? "flex-row" : "flex-col", className)} {...props}>
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        const last = i === steps.length - 1
        return (
          <li key={step.title} aria-current={active ? "step" : undefined} className={cn("relative flex gap-3", row ? "flex-1 flex-col items-center px-1 text-center" : "gap-4 pb-8 last:pb-0")}>
            {!last && (
              <span className={cn("absolute overflow-hidden bg-border", row ? "top-4 left-[calc(50%+26px)] h-0.5 w-[calc(100%-52px)]" : "top-11 bottom-1.5 left-4 w-0.5")}>
                <span
                  className="block size-full origin-top-left bg-lit transition-transform duration-500 ease-out"
                  style={{ transform: done ? undefined : row ? "scaleX(0)" : "scaleY(0)" }}
                />
              </span>
            )}
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full text-sm font-medium transition-[box-shadow,background-color] duration-300",
                done && "bg-lit text-lit-foreground raised-1 [--hi:rgba(255,255,255,0.35)]",
                active && "bg-card raised-2",
                !done && !active && "bg-well text-muted-foreground carved"
              )}
            >
              {done ? <Check className="size-4 animate-spring-in" strokeWidth={3} aria-label="Done" /> : i + 1}
            </span>
            <span className={cn("grid gap-0.5 text-sm", !row && "content-center")}>
              <span className={cn("font-medium", !done && !active && "text-muted-foreground")}>{step.title}</span>
              {step.description && <span className="text-[13px] text-muted-foreground max-sm:hidden">{step.description}</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
