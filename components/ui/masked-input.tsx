"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

const places: Record<string, RegExp> = { "9": /\d/, A: /[a-z]/i, "*": /[a-z\d]/i }

/** Puts text in the shape of a pattern, and drops what does not fit. */
export function mask(text: string, pattern: string) {
  const typed = [...text].filter((c) => /[a-z\d]/i.test(c))
  let out = ""
  let waiting = "" // fixed characters, added once something follows them
  for (const place of pattern) {
    if (!places[place]) {
      waiting += place
      if (typed[0]?.toUpperCase() === place) typed.shift()
      continue
    }
    while (typed.length && !places[place].test(typed[0])) typed.shift()
    if (!typed.length) break
    out += waiting + typed.shift()!.toUpperCase()
    waiting = ""
  }
  return out
}

export function MaskedInput({
  pattern,
  value,
  defaultValue = "",
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "pattern"> & {
  pattern: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, complete: boolean) => void
}) {
  const [inner, setInner] = React.useState(() => mask(defaultValue, pattern))
  const current = value ?? inner
  return (
    <Input
      data-slot="masked-input"
      value={current}
      autoComplete="off"
      spellCheck={false}
      inputMode={pattern.includes("A") || pattern.includes("*") ? undefined : "numeric"}
      placeholder={pattern.replaceAll("9", "0")}
      onChange={(e) => {
        const box = e.target
        const next = mask(box.value, pattern)
        // The caret goes after the text that was left of it, in its new shape.
        const caret = box.selectionStart === box.value.length ? next.length : mask(box.value.slice(0, box.selectionStart ?? 0), pattern).length
        box.value = next
        box.setSelectionRange(caret, caret)
        setInner(next)
        if (next !== current) onValueChange?.(next, next.length === pattern.length)
      }}
      className={cn("font-mono tracking-wide placeholder:text-muted-foreground/60", className)}
      {...props}
    />
  )
}
