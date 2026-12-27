"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

// With type="single" one tile slides between the items. With "multiple" each item is its own tile.
export function ToggleGroup({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-type={props.type}
      className={cn(
        "group/toggles inline-flex w-fit gap-0.5 rounded-xl bg-well p-1 carved",
        props.type === "single" && "slide-track before:rounded-md before:bg-card before:raised-2",
        className
      )}
      {...props}
    />
  )
}

export function ToggleGroupItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "relative inline-flex h-7 min-w-7 cursor-pointer items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-[box-shadow,color] duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*=size-])]:size-4",
        "data-[state=on]:slide-on data-[state=on]:text-foreground not-supports-[anchor-scope:--on]:data-[state=on]:raised-1 group-data-[type=multiple]/toggles:data-[state=on]:bg-card group-data-[type=multiple]/toggles:data-[state=on]:raised-1",
        className
      )}
      {...props}
    />
  )
}
