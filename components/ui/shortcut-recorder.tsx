"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd"

const signs: Record<string, string> = { Meta: "⌘", Control: "Ctrl", Alt: "Alt", Shift: "⇧", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Space: "Space", Enter: "↵" }
const holds = ["Control", "Alt", "Shift", "Meta"]

/** e.code names the key itself, because Alt and Shift change what e.key says. */
function read(e: React.KeyboardEvent) {
  const held = [e.ctrlKey && "Control", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"].filter(Boolean) as string[]
  const key = holds.includes(e.key) ? undefined : e.code.replace(/^(Key|Digit)/, "")
  return { held, key }
}

export function ShortcutRecorder({
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Click to record",
  "aria-label": label = "Shortcut",
  disabled,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  "aria-label"?: string
  disabled?: boolean
  className?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [held, setHeld] = React.useState<string[]>() // set while recording
  const current = value ?? inner
  const keys = held ?? (current ? current.split("+") : [])

  function save(next: string) {
    setHeld(undefined)
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="shortcut-recorder" className={cn("relative w-full", className)}>
      <button
        type="button"
        disabled={disabled}
        aria-label={`${label}: ${held ? "press the keys" : current || "none"}`}
        onClick={() => setHeld([])}
        onBlur={() => setHeld(undefined)}
        onKeyDown={(e) => {
          if (!held) return
          // Tab still leaves, so nobody gets stuck here.
          if (e.key === "Tab") return setHeld(undefined)
          e.preventDefault()
          e.stopPropagation()
          const now = read(e)
          if (e.key === "Escape" && !now.held.length) return setHeld(undefined)
          const alone = /^F\d+$/.test(now.key ?? "")
          if (now.key && (now.held.some((h) => h !== "Shift") || alone)) save([...now.held, now.key].join("+"))
          else setHeld(now.held)
        }}
        onKeyUp={(e) => held && setHeld(read(e).held)}
        className={cn(
          "flex h-11 w-full cursor-pointer items-center gap-1.5 rounded-lg bg-well px-3 text-sm carved focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
          held && "outline-2 outline-lit focus-visible:outline-lit"
        )}
      >
        {keys.map((key) => <Kbd key={key} className="h-7 min-w-7 animate-spring-in">{signs[key] ?? key}</Kbd>)}
        {!keys.length && <span className="px-0.5 text-muted-foreground">{held ? "Press the keys" : placeholder}</span>}
      </button>
      {current && !held && !disabled && (
        <button
          type="button"
          aria-label="Clear the shortcut"
          onClick={() => save("")}
          className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-muted-foreground hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
