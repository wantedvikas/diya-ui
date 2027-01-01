"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const usual = ["60", "170", "350", "1k", "3.5k", "10k"]
const ready = { Flat: [0, 0, 0, 0, 0, 0], Bass: [8, 6, 2, 0, 0, 1], Voice: [-4, -1, 3, 6, 4, 0] }

export function Equalizer({
  bands = usual,
  presets = ready,
  value,
  defaultValue = bands.map(() => 0),
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  bands?: string[]
  presets?: Record<string, number[]>
  value?: number[]
  defaultValue?: number[]
  onValueChange?: (value: number[]) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const preset = Object.keys(presets).find((name) => presets[name].every((n, i) => n === current[i])) ?? ""

  function change(next: number[]) {
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div role="group" aria-label="Equalizer" data-slot="equalizer" className={cn("grid w-full gap-6", className)} {...props}>
      <ToggleGroup type="single" aria-label="Preset" value={preset} onValueChange={(name) => name && change(presets[name])} className="mx-auto">
        {Object.keys(presets).map((name) => <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>)}
      </ToggleGroup>
      <div className="flex justify-between gap-1">
        {bands.map((band, i) => (
          <div key={band} className="grid flex-1 justify-items-center gap-2.5 text-xs text-muted-foreground tabular-nums">
            <span aria-hidden className={cn("font-medium", current[i] !== 0 && "text-foreground")}>{current[i] > 0 ? `+${current[i]}` : String(current[i]).replace("-", "\u2212")}</span>
            <Slider
              orientation="vertical"
              aria-label={`${band} hertz`}
              min={-12}
              max={12}
              value={[current[i]]}
              onValueChange={([n]) => change(current.map((old, k) => (k === i ? n : old)))}
              className="data-[orientation=vertical]:h-36"
            />
            {band}
          </div>
        ))}
      </div>
    </div>
  )
}
