"use client"

import * as React from "react"
import { Delete } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/** Number keys for a PIN or an amount. Typing on a real keyboard works while it has the focus. */
export function Keypad({
  value,
  defaultValue = "",
  onValueChange,
  maxLength = 12,
  decimal = false,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  maxLength?: number
  decimal?: boolean
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner

  function press(key: string) {
    if (disabled) return
    const next = key === "back" ? current.slice(0, -1) : current + key
    if (next.length > maxLength || (key === "." && (!decimal || current.includes(".")))) return
    setInner(next)
    if (next !== current) onValueChange?.(next)
  }

  const key = cn(buttonVariants(), "h-14 rounded-xl text-xl tabular-nums raised-3 active:pressed-3 [&_svg]:size-5!")
  return (
    <div
      role="group"
      aria-label="Number keys"
      data-slot="keypad"
      onKeyDown={(e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return
        if (/^[\d.]$/.test(e.key)) press(e.key)
        else if (e.key === "Backspace") press("back")
      }}
      className={cn("grid w-full max-w-64 grid-cols-3 gap-3 select-none", className)}
      {...props}
    >
      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => (
        <button key={n} type="button" disabled={disabled} onClick={() => press(n)} className={key}>{n}</button>
      ))}
      {decimal ? <button type="button" disabled={disabled} aria-label="Decimal point" onClick={() => press(".")} className={key}>.</button> : <span />}
      <button type="button" disabled={disabled} onClick={() => press("0")} className={key}>0</button>
      <button type="button" disabled={disabled || !current} aria-label="Delete last" onClick={() => press("back")} className={cn(key, "bg-secondary")}>
        <Delete />
      </button>
    </div>
  )
}

/** Shows how many digits of a PIN are in, without showing them. */
export function PinDots({ length, filled, className, ...props }: React.ComponentProps<"div"> & { length: number; filled: number }) {
  return (
    <div role="status" aria-label={`${filled} of ${length} digits entered`} className={cn("flex justify-center gap-3.5", className)} {...props}>
      {Array.from({ length }, (_, i) => (
        <span key={i} className="size-3.5 overflow-hidden rounded-full bg-well carved">
          <span className={cn("block size-full rounded-full bg-lit transition-[scale] duration-200 ease-spring", i >= filled && "scale-0")} />
        </span>
      ))}
    </div>
  )
}
