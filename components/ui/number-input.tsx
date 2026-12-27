"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function NumberInput({
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  className,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "min" | "max" | "step" | "type" | "onChange"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string>()
  const current = value ?? inner

  function commit(next: number) {
    setDraft(undefined)
    if (Number.isNaN(next)) return
    // toFixed drops float noise such as 0.1 + 0.2 = 0.30000000000000004.
    const clean = Number(Math.min(max, Math.max(min, next)).toFixed(10))
    setInner(clean)
    if (clean !== current) onValueChange?.(clean)
  }

  return (
    <div data-slot="number-input" className={cn("inline-flex w-fit items-center gap-1 rounded-xl bg-well p-1 carved", className)}>
      <Button size="icon-sm" aria-label="Decrease" disabled={disabled || current <= min} onClick={() => commit(current - step)}>
        <Minus />
      </Button>
      <input
        type="text"
        inputMode="decimal"
        role="spinbutton"
        aria-valuenow={current}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        disabled={disabled}
        value={draft ?? String(current)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => draft !== undefined && commit(draft.trim() === "" ? NaN : Number(draft))}
        onKeyDown={(e) => {
          const typed = draft === undefined || draft.trim() === "" ? current : Number(draft)
          if (e.key === "Enter") commit(typed)
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault()
            commit((Number.isNaN(typed) ? current : typed) + (e.key === "ArrowUp" ? step : -step))
          }
        }}
        className="h-8 w-12 rounded-md bg-transparent text-center text-sm font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
        {...props}
      />
      <Button size="icon-sm" aria-label="Increase" disabled={disabled || current >= max} onClick={() => commit(current + step)}>
        <Plus />
      </Button>
    </div>
  )
}
