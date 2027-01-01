"use client"

import * as React from "react"

import { InputGroup, InputGroupInput, InputGroupText } from "@/components/ui/input-group"

export function CurrencyInput({
  value,
  defaultValue = null,
  onValueChange,
  currency = "INR",
  locale = "en-IN",
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange"> & {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  currency?: string
  locale?: string
}) {
  const { point, sign, decimals, group } = React.useMemo(() => {
    const format = new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol" })
    const parts = format.formatToParts(1.5)
    return {
      point: new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal")!.value,
      sign: parts.find((p) => p.type === "currency")!.value,
      decimals: format.resolvedOptions().maximumFractionDigits ?? 2,
      group: (digits: string) => (digits ? BigInt(digits).toLocaleString(locale) : ""),
    }
  }, [currency, locale])

  const write = (n: number | null) => {
    if (n === null) return ""
    const [whole, rest] = String(Number(n.toFixed(decimals))).split(".")
    return group(whole) + (rest ? point + rest.padEnd(decimals, "0") : "")
  }
  const read = (s: string) => (/\d/.test(s) ? Number([...s].map((c) => (c === point ? "." : /\d/.test(c) ? c : "")).join("")) : null)

  const [text, setText] = React.useState(() => write(value ?? defaultValue))
  // A new value from outside replaces the text, a value that only repeats it does not.
  if (value !== undefined && value !== read(text)) setText(write(value))

  function type(e: React.ChangeEvent<HTMLInputElement>) {
    const box = e.target
    const keep = (s: string) => s.replace(new RegExp(`[^\\d\\${point}]`, "g"), "")
    const before = keep(box.value.slice(0, box.selectionStart ?? 0)).length
    const [whole, ...rest] = keep(box.value).slice(0, 18).split(point)
    const next = group(whole) + (rest.length && decimals ? point + rest.join("").slice(0, decimals) : "")
    // Put the caret back after the same number of typed characters.
    let caret = 0
    for (let seen = 0; caret < next.length && seen < before; caret++) if (keep(next[caret])) seen++
    box.value = next
    box.setSelectionRange(caret, caret)
    setText(next)
    if (read(next) !== read(text)) onValueChange?.(read(next))
  }

  return (
    <InputGroup data-slot="currency-input" className={className}>
      <InputGroupText>{sign}</InputGroupText>
      <InputGroupInput type="text" inputMode="decimal" autoComplete="off" value={text} onChange={type} onBlur={() => setText(write(read(text)))} className="tabular-nums" {...props} />
      <InputGroupText className="text-[13px]">{currency}</InputGroupText>
    </InputGroup>
  )
}
