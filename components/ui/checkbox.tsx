"use client"

import * as React from "react"
import { Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group size-5.5 shrink-0 cursor-pointer rounded-[7px] transition-[background-color,box-shadow] duration-150 bg-well carved focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:outline-2 aria-invalid:outline-destructive",
        "data-[state=checked]:bg-lit data-[state=checked]:raised-1 data-[state=checked]:[--hi:rgba(255,255,255,0.35)] data-[state=indeterminate]:bg-lit data-[state=indeterminate]:raised-1 data-[state=indeterminate]:[--hi:rgba(255,255,255,0.35)]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="grid place-items-center text-lit-foreground">
        {/* pathLength makes the whole tick 1 unit long, so it can be drawn. */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" className="size-4 group-data-[state=indeterminate]:hidden">
          <path d="M5 12.5 10 17.5 19.5 7" pathLength={1} strokeDasharray="1" className="animate-draw" />
        </svg>
        <Minus className="hidden size-4 group-data-[state=indeterminate]:block" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
