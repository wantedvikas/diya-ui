"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** The box around a row of segments. Left and right arrows move between them. */
export function Segments({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-segments
      className={cn(
        "flex h-10 w-fit items-center gap-0.5 rounded-lg bg-well px-2.5 text-base carved has-focus-visible:outline-2 has-focus-visible:outline-ring has-disabled:opacity-50 aria-invalid:outline-2 aria-invalid:outline-destructive md:text-sm",
        className
      )}
      {...props}
    />
  )
}

/** One number of a few digits. Moves on by itself once no more digits fit. */
export function Segment({
  value,
  onValueChange,
  min = 0,
  max,
  digits = 2,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "min" | "max"> & {
  value?: number
  onValueChange: (value?: number) => void
  min?: number
  max: number
  digits?: number
}) {
  const [draft, setDraft] = React.useState<string>()

  function go(from: HTMLInputElement, by: number) {
    const all = [...from.closest("[data-segments]")!.querySelectorAll("input")]
    all[all.indexOf(from) + by]?.focus()
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      role="spinbutton"
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      value={draft ?? (value === undefined ? "" : String(value).padStart(digits, "0"))}
      onFocus={(e) => e.target.select()}
      onBlur={() => setDraft(undefined)}
      onChange={(e) => {
        const text = e.target.value.replace(/\D/g, "").slice(-digits)
        const n = Number(text)
        setDraft(text)
        if (!text) return onValueChange(undefined)
        if (n >= min && n <= max) onValueChange(n)
        if (text.length === digits || n * 10 > max) go(e.target, 1)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          go(e.currentTarget, e.key === "ArrowLeft" ? -1 : 1)
        }
        if (e.key === "Backspace" && !e.currentTarget.value) go(e.currentTarget, -1)
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
        e.preventDefault()
        setDraft(undefined)
        const up = e.key === "ArrowUp"
        const next = value === undefined ? (up ? min : max) : value + (up ? 1 : -1)
        onValueChange(next > max ? min : next < min ? max : next)
      }}
      style={{ width: `calc(${digits}ch + 12px)` }}
      className={cn("h-7 rounded-md bg-transparent text-center tabular-nums outline-none placeholder:text-muted-foreground focus:bg-card focus:raised-1", className)}
      {...props}
    />
  )
}
