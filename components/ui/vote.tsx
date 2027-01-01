"use client"

import * as React from "react"
import { ArrowBigDown, ArrowBigUp } from "lucide-react"

import { cn } from "@/lib/utils"

type Value = -1 | 0 | 1

export function Vote({
  score,
  value,
  defaultValue = 0,
  onValueChange,
  orientation = "vertical",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  score: number
  value?: Value
  defaultValue?: Value
  onValueChange?: (value: Value) => void
  orientation?: "horizontal" | "vertical"
}) {
  const [inner, setInner] = React.useState<Value>(defaultValue)
  const current = value ?? inner

  const arrow = (to: 1 | -1, label: string, Icon: typeof ArrowBigUp) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={current === to}
      onClick={() => {
        const next = current === to ? 0 : to
        setInner(next)
        onValueChange?.(next)
      }}
      className="grid size-9 cursor-pointer place-items-center rounded-lg bg-card text-muted-foreground transition-[box-shadow,translate,color] duration-100 raised-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:pressed-2 aria-pressed:bg-well aria-pressed:text-lit aria-pressed:pressed-1 aria-pressed:[&_svg]:fill-current"
    >
      <Icon className="size-5" />
    </button>
  )

  return (
    <div role="group" aria-label="Vote" data-slot="vote" className={cn("flex w-fit items-center gap-1.5 rounded-xl bg-well p-1.5 carved", orientation === "vertical" && "flex-col", className)} {...props}>
      {arrow(1, "Vote up", ArrowBigUp)}
      <span aria-live="polite" className="min-w-9 text-center text-sm font-semibold tabular-nums">{score + current}</span>
      {arrow(-1, "Vote down", ArrowBigDown)}
    </div>
  )
}
