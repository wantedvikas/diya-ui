"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("grid grid-cols-[minmax(0,1fr)] gap-5", className)} {...props} />
}

export function TabsList({
  className,
  variant = "tray",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & { variant?: "tray" | "line" }) {
  return (
    <TabsPrimitive.List
      data-variant={variant}
      className={cn(
        "group/tabs flex w-fit max-w-full slide-track gap-0.5",
        variant === "tray"
          ? "rounded-xl bg-well p-1 carved before:rounded-md before:bg-card before:raised-2"
          : "w-full border-b before:top-auto! before:-bottom-px! before:h-0.5 before:bg-lit",
        className
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "relative inline-flex h-7 cursor-pointer items-center justify-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=line]/tabs:h-10 [&_svg:not([class*=size-])]:size-4",
        "data-[state=active]:slide-on data-[state=active]:text-foreground not-supports-[anchor-scope:--on]:data-[state=active]:raised-1",
        className
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn("min-w-0 animate-fade-in rounded-md text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring", className)}
      {...props}
    />
  )
}
