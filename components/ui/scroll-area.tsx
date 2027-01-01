"use client"

import * as React from "react"
import { ScrollArea as ScrollPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Bar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <ScrollPrimitive.Scrollbar
      orientation={orientation}
      className={cn(
        "group/bar flex touch-none rounded-full bg-well p-0.5 transition-opacity select-none carved data-[state=hidden]:opacity-0",
        orientation === "vertical" ? "my-2 mr-1.5 w-2.5" : "mx-2 mb-1.5 h-2.5 flex-col"
      )}
    >
      <ScrollPrimitive.Thumb className="relative flex-1 rounded-full bg-muted-foreground/60 transition-colors before:absolute before:-inset-2 hover:bg-muted-foreground active:bg-lit" />
    </ScrollPrimitive.Scrollbar>
  )
}

export function ScrollArea({
  orientation = "vertical",
  type = "auto",
  "aria-label": label,
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollPrimitive.Root> & { orientation?: "vertical" | "horizontal" | "both" }) {
  return (
    <ScrollPrimitive.Root data-slot="scroll-area" type={type} className={cn("relative overflow-hidden", className)} {...props}>
      {/* Focusable, so the arrow keys can scroll it. */}
      <ScrollPrimitive.Viewport tabIndex={0} role={label ? "region" : undefined} aria-label={label} className="size-full max-h-[inherit] rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
        {children}
      </ScrollPrimitive.Viewport>
      {orientation !== "horizontal" && <Bar orientation="vertical" />}
      {orientation !== "vertical" && <Bar orientation="horizontal" />}
      <ScrollPrimitive.Corner />
    </ScrollPrimitive.Root>
  )
}
