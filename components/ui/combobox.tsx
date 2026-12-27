"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export type Option = { value: string; label: string }

export function Combobox({
  options,
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Select",
  searchPlaceholder = "Search",
  emptyText = "Nothing found",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  options: Option[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const picked = options.find((o) => o.value === current)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        role="combobox"
        data-slot="combobox"
        className={cn(
          "flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg bg-card px-3.5 text-sm font-medium raised-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-expanded:pressed-2",
          className
        )}
        {...props}
      >
        <span className={cn("truncate", !picked && "text-muted-foreground")}>{picked?.label ?? placeholder}</span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) min-w-52 rounded-lg p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            {options.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                keywords={[option.label]}
                onSelect={() => {
                  setInner(option.value)
                  onValueChange?.(option.value)
                  setOpen(false)
                }}
              >
                {option.label}
                {option.value === current && <Check className="ml-auto text-primary" />}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
