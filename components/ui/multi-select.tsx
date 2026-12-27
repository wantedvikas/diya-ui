"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select",
  searchPlaceholder = "Search",
  emptyText = "Nothing found",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  options: { value: string; label: string }[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner

  function toggle(item: string) {
    const next = current.includes(item) ? current.filter((v) => v !== item) : [...current, item]
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <Popover>
      <PopoverTrigger
        role="combobox"
        aria-haspopup="listbox"
        data-slot="multi-select"
        className={cn(
          "flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg bg-card px-3 py-1.5 text-left text-sm raised-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-expanded:pressed-2",
          className
        )}
        {...props}
      >
        <span className="flex flex-wrap gap-2">
          {current.length === 0 && <span className="px-1 text-muted-foreground">{placeholder}</span>}
          {current.map((v) => (
            <Badge key={v}>{options.find((o) => o.value === v)?.label ?? v}</Badge>
          ))}
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) min-w-52 rounded-lg p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList aria-multiselectable>
            <CommandEmpty>{emptyText}</CommandEmpty>
            {options.map((option) => {
              const on = current.includes(option.value)
              return (
                <CommandItem key={option.value} value={option.value} keywords={[option.label]} aria-checked={on} onSelect={() => toggle(option.value)}>
                  <span className={cn("grid size-4.5 place-items-center rounded-[5px]", on ? "bg-lit" : "bg-well carved")}>
                    {on && <Check className="size-3.5 text-lit-foreground" strokeWidth={3} />}
                  </span>
                  {option.label}
                </CommandItem>
              )
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
