"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function BottomNav({
  items,
  value,
  defaultValue = items[0]?.id,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "defaultValue"> & {
  items: { id: string; label: string; icon: React.ReactNode; count?: number }[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const at = Math.max(0, items.findIndex((item) => item.id === current))
  return (
    <nav data-slot="bottom-nav" aria-label="Main" className={cn("w-full rounded-2xl bg-card p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] raised-4", className)} {...props}>
      <div className="relative grid auto-cols-fr grid-flow-col">
        <span aria-hidden className="absolute inset-y-0 left-0 rounded-xl bg-well transition-transform duration-300 ease-spring carved motion-reduce:transition-none" style={{ width: `${100 / items.length}%`, transform: `translateX(${at * 100}%)` }} />
        {items.map((item) => {
          const on = item.id === current
          return (
            <button
              key={item.id}
              type="button"
              aria-current={on ? "page" : undefined}
              onClick={() => {
                setInner(item.id)
                onValueChange?.(item.id)
              }}
              className={cn(
                "relative grid h-14 min-w-0 cursor-pointer content-center justify-items-center gap-1 rounded-xl text-[11px] font-medium text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring [&_svg]:size-5.5",
                on && "text-foreground [&_svg]:text-lit"
              )}
            >
              <span className="relative">
                {item.icon}
                {!!item.count && <span className="absolute -top-1.5 left-3.5 grid h-4 min-w-4 place-items-center rounded-full bg-lit px-1 text-[10px] leading-none font-semibold text-lit-foreground tabular-nums">{item.count}<span className="sr-only"> new</span></span>}
              </span>
              <span className="max-w-full truncate px-1">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
