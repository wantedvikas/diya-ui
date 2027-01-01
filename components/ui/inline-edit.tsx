"use client"

import * as React from "react"
import { Pencil } from "lucide-react"

import { cn } from "@/lib/utils"

const shape = "-mx-2 min-h-9 rounded-lg px-2 py-1 text-left"

export function InlineEdit({
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Add text",
  "aria-label": label = "Text",
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  "aria-label"?: string
  className?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string>()
  const back = React.useRef(false)
  const current = value ?? inner

  function close(save: boolean) {
    const next = draft?.trim() ?? current
    setDraft(undefined)
    if (!save || next === current) return
    setInner(next)
    onValueChange?.(next)
  }

  if (draft !== undefined)
    return (
      <input
        autoFocus
        aria-label={label}
        value={draft}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => close(true)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || (e.key !== "Enter" && e.key !== "Escape")) return
          e.stopPropagation()
          e.preventDefault() // or Enter would also press the button that takes the place of this field
          back.current = true
          close(e.key === "Enter")
        }}
        className={cn(shape, "w-[calc(100%+1rem)] bg-well carved outline-none focus-visible:outline-2 focus-visible:outline-ring", className)}
      />
    )

  return (
    <button
      type="button"
      data-slot="inline-edit"
      aria-label={`${label}: ${current || placeholder}. Edit`}
      // The keyboard comes back here after Enter or Escape.
      ref={(el) => {
        if (!el || !back.current) return
        back.current = false
        el.focus()
      }}
      onClick={() => setDraft(current)}
      className={cn(shape, "group flex w-fit max-w-[calc(100%+1rem)] cursor-text items-center gap-2 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring", !current && "text-muted-foreground", className)}
    >
      <span className="min-w-0 truncate">{current || placeholder}</span>
      <Pencil aria-hidden className="size-3.5 shrink-0 text-muted-foreground opacity-60 group-hover:opacity-100" />
    </button>
  )
}
