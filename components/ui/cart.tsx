"use client"

import * as React from "react"
import { ShoppingBag, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { NumberInput } from "@/components/ui/number-input"

export type CartItem = { id: string; name: string; price: number; quantity: number; image?: string; note?: string }

export function Cart({
  items,
  onItemsChange,
  format,
  extras = [],
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  items: CartItem[]
  onItemsChange: (items: CartItem[]) => void
  format: (value: number) => string
  extras?: { label: string; value: number }[]
}) {
  const goods = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = goods + extras.reduce((sum, extra) => sum + extra.value, 0)
  if (!items.length)
    return (
      <section data-slot="cart" aria-label="Cart" className={cn("grid w-full justify-items-center gap-3 rounded-2xl bg-card px-6 py-14 text-sm text-muted-foreground raised-4", className)} {...props}>
        <span className="grid size-12 place-items-center rounded-xl bg-well carved"><ShoppingBag className="size-5" /></span>
        Your cart is empty
      </section>
    )
  return (
    <section data-slot="cart" aria-label="Cart" className={cn("grid w-full gap-5 rounded-2xl bg-card p-5 text-sm raised-4", className)} {...props}>
      <ul className="grid">
        {items.map((item) => (
          <li key={item.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3.5 border-b py-4 first:pt-0">
            {item.image ? <img src={item.image} alt="" className="size-17 rounded-xl bg-well object-cover" /> : <span />}
            <div className="grid content-between gap-2">
              <div>
                <p className="truncate font-medium">{item.name}</p>
                {item.note && <p className="truncate text-[13px] text-muted-foreground">{item.note}</p>}
              </div>
              <NumberInput
                aria-label={`How many ${item.name}`}
                min={1}
                max={99}
                value={item.quantity}
                onValueChange={(n) => onItemsChange(items.map((old) => (old.id === item.id ? { ...old, quantity: Math.round(n) } : old)))}
                className="-ml-0.5 origin-left scale-90"
              />
            </div>
            <div className="flex flex-col items-end justify-between">
              <Button size="icon-sm" variant="ghost" aria-label={`Remove ${item.name}`} onClick={() => onItemsChange(items.filter((old) => old.id !== item.id))} className="-mt-1.5 -mr-1.5"><X /></Button>
              <span className="pb-2 font-medium tabular-nums">{format(item.price * item.quantity)}</span>
            </div>
          </li>
        ))}
      </ul>
      <dl className="grid gap-2 tabular-nums">
        {extras.length > 0 && [{ label: "Goods", value: goods }, ...extras].map((row) => (
          <div key={row.label} className="flex justify-between text-muted-foreground"><dt>{row.label}</dt><dd>{format(row.value)}</dd></div>
        ))}
        <div aria-live="polite" className="flex items-baseline justify-between pt-1 font-semibold"><dt>Total</dt><dd className="text-xl">{format(total)}</dd></div>
      </dl>
      {children}
    </section>
  )
}
