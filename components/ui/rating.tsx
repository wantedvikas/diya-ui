"use client"

import * as React from "react"
import { Star } from "lucide-react"

import { cn } from "@/lib/utils"

export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  className,
  "aria-label": label = "Rating",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number>()
  const name = React.useId()
  const current = value ?? inner
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  if (readOnly)
    return (
      <div role="img" aria-label={`${label}: ${current} out of ${max}`} className={cn("flex gap-0.5", className)} {...props}>
        {stars.map((n) => (
          <span key={n} className="relative">
            <Star className="size-5 fill-border text-border" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, current - n + 1)) * 100}%` }}>
              <Star className="size-5 fill-lit text-lit" />
            </span>
          </span>
        ))}
      </div>
    )

  return (
    <div role="radiogroup" aria-label={label} onPointerLeave={() => setHover(undefined)} className={cn("flex", className)} {...props}>
      {stars.map((n) => {
        const on = n <= (hover ?? current)
        return (
          <label
            key={n}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(n)}
            className="grid size-8 cursor-pointer place-items-center rounded-md has-focus-visible:outline-2 has-focus-visible:outline-ring"
          >
            <input
              type="radio"
              name={name}
              value={n}
              checked={current === n}
              onChange={() => {
                setInner(n)
                onValueChange?.(n)
              }}
              className="sr-only"
            />
            <span className="sr-only">{n}</span>
            <Star className={cn("size-5.5 transition-colors duration-100", on ? "fill-lit text-lit" : "text-muted-foreground")} />
          </label>
        )
      })}
    </div>
  )
}
