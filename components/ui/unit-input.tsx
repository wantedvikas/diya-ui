"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function UnitInput({
  units,
  value,
  defaultValue = null,
  onValueChange,
  decimals = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange"> & {
  units: { name: string; size: number }[]
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  decimals?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [unit, setUnit] = React.useState(units[0].name)
  const [draft, setDraft] = React.useState<string>()
  const current = value === undefined ? inner : value
  const { size } = units.find((u) => u.name === unit)!
  const shown = current === null ? "" : String(Number((current / size).toFixed(decimals)))

  return (
    <div data-slot="unit-input" className={cn("flex w-full gap-3", className)}>
      <Input
        type="text"
        inputMode="decimal"
        value={draft ?? shown}
        onChange={(e) => {
          const text = e.target.value.replace(",", ".")
          if (!/^-?\d*\.?\d*$/.test(text)) return
          setDraft(text)
          const next = /\d/.test(text) ? Number(text) * size : null
          setInner(next)
          onValueChange?.(next)
        }}
        onBlur={() => setDraft(undefined)}
        className="tabular-nums"
        {...props}
      />
      <ToggleGroup
        type="single"
        aria-label="Unit"
        value={unit}
        onValueChange={(next) => {
          if (!next) return
          setDraft(undefined)
          setUnit(next)
        }}
        className="h-10 shrink-0 items-center"
      >
        {units.map(({ name }) => <ToggleGroupItem key={name} value={name} className="h-8">{name}</ToggleGroupItem>)}
      </ToggleGroup>
    </div>
  )
}
