"use client"

import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type { DateRange } from "react-day-picker"

const icons = { left: ChevronLeft, right: ChevronRight, up: ChevronDown, down: ChevronDown }

export function Calendar({ className, classNames, components, ...props }: React.ComponentProps<typeof DayPicker>) {
  // The calendar reads today's date, which Next.js only allows below a Suspense when it prerenders a page.
  return (
    <React.Suspense fallback={<div className={cn("h-76 w-74", className)} />}>
      <DayPicker
        data-slot="calendar"
        showOutsideDays
        className={cn("w-fit", className)}
        classNames={{
          months: "relative flex flex-col gap-8 sm:flex-row",
          month: "grid gap-3",
          month_caption: "flex h-8 items-center justify-center text-sm font-semibold",
          nav: "absolute inset-x-0 top-0 flex justify-between",
          button_previous: buttonVariants({ size: "icon-sm", variant: "ghost" }),
          button_next: buttonVariants({ size: "icon-sm", variant: "ghost" }),
          month_grid: "border-collapse",
          weekday: "size-9 text-xs font-normal text-muted-foreground",
          day: "group size-10 p-0.5 text-center",
          day_button:
            "size-9 cursor-pointer rounded-md text-sm tabular-nums hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
          today: "[&>button]:font-semibold [&>button]:text-lit",
          outside: "[&>button]:text-muted-foreground/60",
          disabled: "[&>button]:line-through",
          selected:
            "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:raised-1 [&>button]:[--hi:rgba(255,255,255,0.22)]",
          range_middle:
            "[&>button]:bg-secondary [&>button]:text-foreground",
          ...classNames,
        }}
        components={{
          Chevron: ({ orientation = "right" }) => {
            const Icon = icons[orientation]
            return <Icon className="size-4" />
          },
          ...components,
        }}
        {...props}
      />
    </React.Suspense>
  )
}
