"use client"

import * as React from "react"
import { CalendarDays } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Calendar, type DateRange } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type Props<Mode, Value> = {
  mode?: Mode
  value?: Value
  defaultValue?: Value
  onValueChange?: (value: Value | undefined) => void
}

const write = (date: Date) => date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

export function DatePicker({
  placeholder = "Pick a date",
  className,
  ...props
}: (Props<"single", Date> | (Props<"range", DateRange> & { mode: "range" })) & {
  placeholder?: string
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [single, setSingle] = React.useState(props.mode === "range" ? undefined : props.defaultValue)
  const [range, setRange] = React.useState(props.mode === "range" ? props.defaultValue : undefined)

  let text: string | undefined
  let calendar: React.ReactNode

  if (props.mode === "range") {
    const value = props.value ?? range
    text = value?.from && (value.to ? `${write(value.from)} – ${write(value.to)}` : write(value.from))
    calendar = (
      <Calendar
        mode="range"
        autoFocus
        defaultMonth={value?.from}
        selected={value}
        onSelect={(next) => {
          setRange(next)
          props.onValueChange?.(next)
        }}
      />
    )
  } else {
    const value = props.value ?? single
    text = value && write(value)
    calendar = (
      <Calendar
        mode="single"
        autoFocus
        defaultMonth={value}
        selected={value}
        onSelect={(next) => {
          setSingle(next)
          props.onValueChange?.(next)
          if (next) setOpen(false)
        }}
      />
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={cn(buttonVariants(), "w-full justify-start px-4 aria-expanded:pressed-2", !text && "text-muted-foreground", className)}>
        <CalendarDays className="text-muted-foreground" />
        {text ?? placeholder}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-4">
        {calendar}
      </PopoverContent>
    </Popover>
  )
}
