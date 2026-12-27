"use client"

import * as React from "react"
import { Check, Eye, EyeOff } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

export type PasswordRule = { label: string; test: (value: string) => boolean }

const basic: PasswordRule[] = [
  { label: "10 characters or more", test: (v) => v.length >= 10 },
  { label: "Small and capital letters", test: (v) => /\p{Ll}/u.test(v) && /\p{Lu}/u.test(v) },
  { label: "A number", test: (v) => /\d/.test(v) },
  { label: "A symbol", test: (v) => /[^\p{L}\d\s]/u.test(v) },
]

/** A password you can look at, with an optional list of what it still needs. */
export function PasswordInput({
  showRules = false,
  rules = basic,
  className,
  onChange,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { showRules?: boolean; rules?: PasswordRule[] }) {
  const id = React.useId()
  const [seen, setSeen] = React.useState(false)
  const [inner, setInner] = React.useState(String(props.defaultValue ?? ""))
  const value = props.value === undefined ? inner : String(props.value)
  const passed = rules.filter((rule) => rule.test(value)).length

  return (
    <div data-slot="password-input" className={cn("grid w-full gap-3", className)}>
      <InputGroup className="pr-1">
        <InputGroupInput
          type={seen ? "text" : "password"}
          autoComplete={showRules ? "new-password" : "current-password"}
          autoCapitalize="none"
          spellCheck={false}
          disabled={disabled}
          aria-describedby={showRules ? id : undefined}
          onChange={(e) => {
            setInner(e.target.value)
            onChange?.(e)
          }}
          {...props}
        />
        <Button size="icon-sm" variant="ghost" disabled={disabled} aria-pressed={seen} aria-label="Show password" onClick={() => setSeen(!seen)}>
          {seen ? <EyeOff /> : <Eye />}
        </Button>
      </InputGroup>
      {showRules && (
        <div id={id} className="grid gap-3">
          <div aria-hidden className="flex gap-1.5">
            {rules.map((rule, i) => (
              <span key={rule.label} className="h-1.5 flex-1 overflow-hidden rounded-full bg-well carved">
                <span className={cn("block h-full origin-left rounded-full transition-[scale,background-color] duration-300", passed === rules.length ? "bg-success" : "bg-lit", i >= passed && "scale-x-0")} />
              </span>
            ))}
          </div>
          <ul className="grid gap-1.5 text-[13px] text-muted-foreground">
            {rules.map((rule) => {
              const ok = rule.test(value)
              return (
                <li key={rule.label} className={cn("flex items-center gap-2 transition-colors", ok && "text-foreground")}>
                  <span className={cn("grid size-4 place-items-center rounded-full", ok ? "text-success" : "bg-well carved")}>
                    {ok && <Check className="size-3.5 animate-spring-in" strokeWidth={3} />}
                  </span>
                  {rule.label}
                  <span className="sr-only">{ok ? ", done" : ", missing"}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
