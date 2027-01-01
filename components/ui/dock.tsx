"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type DockItem = { label: string; icon: React.ReactNode; href?: string; onPick?: () => void; active?: boolean }

const GAP = 12
const PAD = 10

export function Dock({ items, size = 48, grow = 22, className, ...props }: React.ComponentProps<"nav"> & { items: DockItem[]; size?: number; grow?: number }) {
  const [x, setX] = React.useState<number>()
  const [over, setOver] = React.useState<number>()
  // Measured against the row at rest, or the icons would run away from the pointer as they grow.
  const width = (i: number) => {
    if (x === undefined) return size
    const middle = PAD + i * (size + GAP) + size / 2
    return size + grow * Math.max(0, Math.cos(Math.min(1, Math.abs(x - middle) / (size * 2.4)) * (Math.PI / 2)))
  }
  const rest = PAD * 2 + items.length * size + (items.length - 1) * GAP

  return (
    <nav
      data-slot="dock"
      className={cn("flex w-fit items-end rounded-2xl bg-panel raised-4", className)}
      style={{ gap: GAP, padding: PAD, height: size + PAD * 2 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const box = e.currentTarget.getBoundingClientRect()
        setX(((e.clientX - box.left) / box.width) * rest)
      }}
      onPointerLeave={() => {
        setX(undefined)
        setOver(undefined)
      }}
      {...props}
    >
      {items.map((item, i) => {
        const Tag = item.href ? "a" : "button"
        return (
          <Tag
            key={item.label}
            {...(item.href ? { href: item.href } : { type: "button" as const })}
            aria-label={item.label}
            aria-current={item.active || undefined}
            onClick={item.onPick}
            onPointerEnter={() => setOver(i)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOver(i)}
            onBlur={() => setOver(undefined)}
            className="relative grid shrink-0 cursor-pointer place-items-center rounded-xl bg-card transition-[width,height] duration-100 ease-out raised-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:pressed-2 [&>svg]:size-[44%]"
            style={{ width: width(i), height: width(i) }}
          >
            {item.icon}
            {over === i && <span aria-hidden className="absolute bottom-full mb-3 animate-fade-in rounded-md bg-primary px-2.5 py-1 text-[13px] whitespace-nowrap text-primary-foreground">{item.label}</span>}
            {item.active && <span aria-hidden className="absolute -bottom-[7px] size-1 rounded-full bg-lit" />}
          </Tag>
        )
      })}
    </nav>
  )
}
