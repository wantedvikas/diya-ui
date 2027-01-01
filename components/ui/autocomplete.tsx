"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"

export function Autocomplete({
  suggestions,
  value,
  defaultValue = "",
  onValueChange,
  limit = 6,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  suggestions: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  limit?: number
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(-1)
  const current = value ?? inner
  const typed = current.trim().toLowerCase()
  const found = typed ? suggestions.filter((s) => s.toLowerCase().includes(typed) && s.toLowerCase() !== typed).slice(0, limit) : []
  const show = open && found.length > 0

  function change(next: string, keepOpen: boolean) {
    setInner(next)
    onValueChange?.(next)
    setOpen(keepOpen)
    setAt(-1)
  }

  return (
    <Popover open={show} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <Input
          role="combobox"
          aria-expanded={show}
          aria-controls={id}
          aria-autocomplete="list"
          aria-activedescendant={show && at >= 0 ? `${id}-${at}` : undefined}
          autoComplete="off"
          value={current}
          onChange={(e) => change(e.target.value, true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (!show || e.nativeEvent.isComposing) return
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault()
              const step = e.key === "ArrowDown" ? 1 : -1
              // -1 is the text box itself, so it is one of the stops.
              setAt(((at + 1 + step + found.length + 1) % (found.length + 1)) - 1)
            }
            if (e.key === "Enter" && at >= 0) {
              e.preventDefault()
              change(found[at], false)
            }
          }}
          {...props}
        />
      </PopoverAnchor>
      <PopoverContent
        align="start"
        sideOffset={6}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        className="w-(--radix-popover-trigger-width) rounded-lg p-1.5"
      >
        <ul id={id} role="listbox" aria-label="Suggestions">
          {found.map((text, i) => {
            const from = text.toLowerCase().indexOf(typed)
            return (
              <li
                key={text}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === at}
                // Before the blur of the text box, which would close the list first.
                onPointerDown={(e) => {
                  e.preventDefault()
                  change(text, false)
                }}
                onPointerEnter={() => setAt(i)}
                className={cn("cursor-pointer rounded-md px-3 py-1.5 text-muted-foreground", i === at && "bg-accent")}
              >
                {text.slice(0, from)}
                <span className="font-semibold text-foreground">{text.slice(from, from + typed.length)}</span>
                {text.slice(from + typed.length)}
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
