"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const sizes = { sm: "h-5.5 [--w:38px]", default: "h-7 [--w:50px]", lg: "h-9 [--w:66px]" }

export function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & { size?: keyof typeof sizes }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group peer w-(--w) shrink-0 cursor-pointer rounded-full p-[3px] transition-[background-color,box-shadow] duration-200 bg-well carved focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-lit",
        sizes[size],
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block aspect-square h-full rounded-full bg-knob raised-2 transition-[translate,scale] duration-250 ease-spring group-active:scale-x-112 data-[state=checked]:translate-x-[calc(var(--w)-100%-6px)]" />
    </SwitchPrimitive.Root>
  )
}
