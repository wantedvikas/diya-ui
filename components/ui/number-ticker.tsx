import * as React from "react"

import { cn } from "@/lib/utils"

/** A number whose digits roll to the new value. format takes the same options as Intl.NumberFormat. */
export function NumberTicker({
  value,
  locale = "en-US",
  format,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { value: number; locale?: string; format?: Intl.NumberFormatOptions }) {
  const text = new Intl.NumberFormat(locale, format).format(value)
  return (
    <span data-slot="number-ticker" className={cn("inline-flex leading-tight tabular-nums", className)} {...props}>
      <span className="sr-only">{text}</span>
      {Array.from(text, (mark, i) => {
        // Counted from the right, so the ones stay the ones when the number gets longer.
        const key = text.length - i
        if (!/\d/.test(mark)) return <span key={key} aria-hidden className="whitespace-pre">{mark}</span>
        return (
          <span key={key} aria-hidden className="h-[1lh] overflow-hidden">
            <span className="grid transition-transform duration-700 ease-spring motion-reduce:transition-none" style={{ transform: `translateY(${-10 * Number(mark)}%)` }}>
              {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
            </span>
          </span>
        )
      })}
    </span>
  )
}
