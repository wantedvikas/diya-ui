"use client"

import * as React from "react"

import { Segment, Segments } from "@/components/ui/segment-parts"

export function DurationInput({
  value,
  defaultValue = 0,
  onValueChange,
  seconds = true,
  disabled,
  "aria-label": label = "Duration",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (seconds: number) => void
  seconds?: boolean
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const total = value ?? inner
  const parts = [
    { label: "Hours", short: "h", size: 3600, max: 99 },
    { label: "Minutes", short: "m", size: 60, max: 59 },
    ...(seconds ? [{ label: "Seconds", short: "s", size: 1, max: 59 }] : []),
  ]
  return (
    <Segments data-slot="duration-input" aria-label={label} {...props}>
      {parts.map(({ label, short, size, max }) => {
        const now = Math.floor(total / size) % (max + 1)
        return (
          <React.Fragment key={short}>
            <Segment
              aria-label={label}
              disabled={disabled}
              value={now}
              max={max}
              onValueChange={(next = 0) => {
                const sum = total + (next - now) * size
                setInner(sum)
                onValueChange?.(sum)
              }}
            />
            <span aria-hidden className="pr-1.5 text-muted-foreground last:pr-0.5">{short}</span>
          </React.Fragment>
        )
      })}
    </Segments>
  )
}
