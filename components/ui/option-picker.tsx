"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type Choice = Record<string, string>

/** A value is crossed out when no variant in stock has it together with the other choices. It can still be picked. */
export function OptionPicker({
  options,
  inStock,
  value,
  defaultValue = inStock[0] ?? {},
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  options: { name: string; values: { label: string; color?: string }[] }[]
  inStock: Choice[]
  value?: Choice
  defaultValue?: Choice
  onValueChange?: (value: Choice) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const id = React.useId()
  const current = value ?? inner
  const fits = (choice: Choice) => inStock.some((v) => Object.entries(choice).every(([name, label]) => v[name] === label))

  return (
    <div data-slot="option-picker" className={cn("grid gap-6", className)} {...props}>
      {options.map(({ name, values }) => (
        <fieldset key={name} className="grid gap-3">
          <legend className="float-left mb-3 text-sm">
            <span className="text-muted-foreground">{name}</span> <span className="ml-1 font-medium">{current[name]}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {values.map(({ label, color }) => {
              const next = { ...current, [name]: label }
              const gone = !fits(next)
              return (
                <label
                  key={label}
                  className={cn(
                    "relative grid cursor-pointer place-items-center bg-card text-sm font-medium transition-[box-shadow,background-color] duration-100 raised-2 has-checked:outline-2 has-checked:outline-offset-2 has-checked:outline-lit has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring",
                    color ? "size-10 rounded-full p-1" : "h-10 min-w-12 rounded-lg px-3.5",
                    gone && "bg-well text-muted-foreground carved"
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-${name}`}
                    checked={current[name] === label}
                    onChange={() => {
                      setInner(next)
                      onValueChange?.(next)
                    }}
                    className="sr-only"
                  />
                  {color ? <span className={cn("size-full rounded-full border border-rim", gone && "opacity-40")} style={{ backgroundColor: color }} /> : <span aria-hidden>{label}</span>}
                  <span className="sr-only">{label}{gone && ", sold out"}</span>
                  {gone && (
                    <svg aria-hidden className="absolute inset-0 size-full text-muted-foreground" preserveAspectRatio="none" viewBox="0 0 10 10">
                      <line x1={color ? 2 : 1} y1={color ? 8 : 9} x2={color ? 8 : 9} y2={color ? 2 : 1} stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                    </svg>
                  )}
                </label>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
