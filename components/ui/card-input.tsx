"use client"

import * as React from "react"
import { CreditCard } from "lucide-react"

import { cn } from "@/lib/utils"
import { InputGroup } from "@/components/ui/input-group"
import { MaskedInput } from "@/components/ui/masked-input"

export type Card = { number: string; expires: string; cvc: string; brand?: string; complete: boolean }

const brands: [string, RegExp][] = [
  ["Visa", /^4/],
  ["Mastercard", /^(5[1-5]|2[2-7])/],
  ["Amex", /^3[47]/],
  ["RuPay", /^(508|60|65|81|82)/],
]

/** The check digit every card number carries. Catches a wrong or swapped digit. */
function luhn(digits: string) {
  const sum = [...digits].reverse().reduce((total, c, i) => {
    const n = Number(c) * (i % 2 ? 2 : 1)
    return total + (n > 9 ? n - 9 : n)
  }, 0)
  return sum % 10 === 0
}

function future(expires: string) {
  const [month, year] = expires.split("/").map(Number)
  return month >= 1 && month <= 12 && new Date(2000 + year, month) > new Date()
}

const bare = "h-full min-w-0 rounded-none bg-transparent px-0 font-sans tracking-normal text-foreground shadow-none! tabular-nums outline-none aria-invalid:text-destructive aria-invalid:outline-none"

export function CardInput({
  onValueChange,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & { onValueChange?: (card: Card) => void; disabled?: boolean }) {
  const box = React.useRef<HTMLDivElement>(null)
  const note = React.useId()
  const [{ number, expires, cvc }, set] = React.useState({ number: "", expires: "", cvc: "" })
  const digits = number.replaceAll(" ", "")
  const brand = brands.find(([, test]) => test.test(digits))?.[0]
  const amex = brand === "Amex"
  const full = digits.length === (amex ? 15 : 16)
  const errors = {
    number: full && !luhn(digits) && "Check the card number.",
    expires: expires.length === 5 && !future(expires) && "This card has expired, or the date is wrong.",
  }
  const problem = errors.number || errors.expires

  function change(part: Partial<Card>, next?: number) {
    const now = { number, expires, cvc, ...part }
    set(now)
    const plain = now.number.replaceAll(" ", "")
    const kind = brands.find(([, test]) => test.test(plain))?.[0]
    const long = kind === "Amex" ? 15 : 16
    onValueChange?.({
      ...now,
      number: plain,
      brand: kind,
      complete: plain.length === long && luhn(plain) && now.expires.length === 5 && future(now.expires) && now.cvc.length === (kind === "Amex" ? 4 : 3),
    })
    if (next) box.current?.querySelectorAll("input")[next]?.focus()
  }

  return (
    <div data-slot="card-input" className={cn("grid w-full gap-2", className)} {...props}>
      <InputGroup ref={box} aria-label="Card details">
        {brand ? <span className="shrink-0 animate-spring-in text-[13px] font-semibold text-foreground">{brand}</span> : <CreditCard />}
        <MaskedInput
          aria-label="Card number"
          aria-invalid={Boolean(errors.number)}
          aria-describedby={problem ? note : undefined}
          autoComplete="cc-number"
          disabled={disabled}
          pattern={amex ? "9999 999999 99999" : "9999 9999 9999 9999"}
          placeholder="Card number"
          value={number}
          onValueChange={(text, done) => change({ number: text }, done && luhn(text.replaceAll(" ", "")) ? 1 : undefined)}
          className={cn(bare, "flex-1")}
        />
        <MaskedInput
          aria-label="Expires, month and year"
          aria-invalid={Boolean(errors.expires)}
          aria-describedby={problem ? note : undefined}
          autoComplete="cc-exp"
          disabled={disabled}
          pattern="99/99"
          placeholder="MM/YY"
          value={expires}
          onValueChange={(text, done) => change({ expires: text }, done && future(text) ? 2 : undefined)}
          className={cn(bare, "w-13 shrink-0")}
        />
        <MaskedInput
          aria-label="Security code"
          autoComplete="cc-csc"
          disabled={disabled}
          pattern={amex ? "9999" : "999"}
          placeholder="CVC"
          value={cvc}
          onValueChange={(text) => change({ cvc: text })}
          className={cn(bare, "w-9 shrink-0")}
        />
      </InputGroup>
      <p id={note} role="alert" className="text-[13px] text-destructive empty:hidden">{problem}</p>
    </div>
  )
}
