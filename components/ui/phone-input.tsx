"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

/** pattern: how a mobile number is usually grouped. Longer numbers are still accepted. */
export type PhoneCountry = { code: string; name: string; dial: string; pattern: string }

export const phoneCountries: PhoneCountry[] = [
  { code: "AU", name: "Australia", dial: "61", pattern: "### ### ###" },
  { code: "BD", name: "Bangladesh", dial: "880", pattern: "#### ######" },
  { code: "BR", name: "Brazil", dial: "55", pattern: "## ##### ####" },
  { code: "CA", name: "Canada", dial: "1", pattern: "### ### ####" },
  { code: "FR", name: "France", dial: "33", pattern: "# ## ## ## ##" },
  { code: "DE", name: "Germany", dial: "49", pattern: "#### #######" },
  { code: "IN", name: "India", dial: "91", pattern: "##### #####" },
  { code: "JP", name: "Japan", dial: "81", pattern: "## #### ####" },
  { code: "NP", name: "Nepal", dial: "977", pattern: "### #######" },
  { code: "SG", name: "Singapore", dial: "65", pattern: "#### ####" },
  { code: "AE", name: "United Arab Emirates", dial: "971", pattern: "## ### ####" },
  { code: "GB", name: "United Kingdom", dial: "44", pattern: "#### ######" },
  { code: "US", name: "United States", dial: "1", pattern: "### ### ####" },
]

const digits = (s: string) => s.replace(/\D/g, "")

function group(number: string, pattern: string) {
  let used = 0
  let out = ""
  for (const mark of pattern) {
    if (used >= number.length) break
    out += mark === "#" ? number[used++] : mark
  }
  return out + number.slice(used)
}

/** Gives you the full number, such as +919876543210. Does not check that the number exists. */
export function PhoneInput({
  value,
  defaultValue = "",
  onValueChange,
  defaultCountry = "IN",
  countries = phoneCountries,
  name,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "type" | "onChange"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  defaultCountry?: string
  countries?: PhoneCountry[]
}) {
  const input = React.useRef<HTMLInputElement>(null)
  const caret = React.useRef<number>(undefined)
  const [inner, setInner] = React.useState(defaultValue)
  const [code, setCode] = React.useState(() => match(value ?? defaultValue, defaultCountry))

  const full = value ?? inner
  const country = countries.find((c) => c.code === match(full, code)) ?? countries[0]
  const number = digits(full).slice(full ? country.dial.length : 0)
  const text = group(number, country.pattern)

  // The country picked before stays when it fits, because the US and Canada share +1.
  function match(phone: string, picked: string) {
    const all = digits(phone)
    const fits = countries.filter((c) => all.startsWith(c.dial)).sort((a, b) => b.dial.length - a.dial.length)
    return (fits.find((c) => c.code === picked) ?? fits[0])?.code ?? picked
  }

  function change(dial: string, next: string) {
    const phone = next ? `+${dial}${next}`.slice(0, 16) : ""
    setInner(phone)
    if (phone !== full) onValueChange?.(phone)
  }

  // Spaces come and go while typing. Keep the caret after the same digit.
  React.useLayoutEffect(() => {
    if (caret.current === undefined) return
    let left = caret.current
    let at = 0
    while (left > 0 && at < text.length) if (/\d/.test(text[at++])) left--
    input.current?.setSelectionRange(at, at)
    caret.current = undefined
  })

  return (
    <InputGroup className={cn("pl-1", className)}>
      <span className="relative flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-card px-2.5 text-sm font-medium text-foreground raised-1 has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-ring">
        {country.code}
        <ChevronDown className="size-3.5 text-muted-foreground" />
        <select
          aria-label="Country"
          disabled={disabled}
          value={country.code}
          onChange={(e) => {
            setCode(e.target.value)
            change(countries.find((c) => c.code === e.target.value)!.dial, number)
          }}
          className="absolute inset-0 cursor-pointer bg-popover text-base text-popover-foreground opacity-0"
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>{c.name} (+{c.dial})</option>
          ))}
        </select>
      </span>
      <span className="text-sm tabular-nums">+{country.dial}</span>
      <InputGroupInput
        ref={input}
        type="tel"
        autoComplete="tel-national"
        placeholder={country.pattern.replaceAll("#", "0")}
        disabled={disabled}
        value={text}
        onChange={(e) => {
          const typed = e.target.value
          if (typed.trim().startsWith("+")) {
            const picked = match(typed, country.code)
            const dial = countries.find((c) => c.code === picked)!.dial
            setCode(picked)
            return change(dial, digits(typed).startsWith(dial) ? digits(typed).slice(dial.length) : digits(typed))
          }
          caret.current = digits(typed.slice(0, e.target.selectionStart ?? typed.length)).length
          change(country.dial, digits(typed))
        }}
        className="tabular-nums"
        {...props}
      />
      {name && <input type="hidden" name={name} value={full} />}
    </InputGroup>
  )
}
