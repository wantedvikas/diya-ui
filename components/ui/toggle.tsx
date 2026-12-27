"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function Toggle({ className, ...props }: React.ComponentProps<typeof TogglePrimitive.Root>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(
        "inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-card px-3 text-sm font-medium transition-[box-shadow,translate,background-color,color] duration-100 raised-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*=size-])]:size-4",
        "data-[state=on]:bg-well data-[state=on]:text-lit data-[state=on]:pressed-2",
        className
      )}
      {...props}
    />
  )
}
