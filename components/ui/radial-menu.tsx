"use client"

import * as React from "react"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function RadialMenu({
  label,
  items,
  radius = 84,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: string; items: { label: string; icon: React.ReactNode; onPick: () => void }[]; radius?: number }) {
  const root = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const buttons = () => [...root.current!.querySelectorAll<HTMLElement>("[role=menuitem]")]
  const size = radius * 2 + 52

  function close(back = true) {
    setOpen(false)
    if (back) root.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus()
  }

  return (
    <div
      ref={root}
      data-slot="radial-menu"
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (!open) return
        if (e.key === "Escape") return close()
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
        if (!step) return
        e.preventDefault()
        const list = buttons()
        const here = list.indexOf(document.activeElement as HTMLElement)
        list[here < 0 ? (step > 0 ? 0 : list.length - 1) : (here + step + list.length) % list.length].focus()
      }}
      {...props}
    >
      <span aria-hidden className={cn("absolute inset-0 rounded-full bg-well transition-[scale,opacity] duration-200 ease-spring carved motion-reduce:transition-none", !open && "scale-25 opacity-0")} />
      <div role="menu" aria-label={label} inert={!open} className="absolute inset-0">
        {items.map((item, i) => {
          const turn = (i / items.length) * 2 * Math.PI - Math.PI / 2
          return (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              tabIndex={-1}
              aria-label={item.label}
              onPointerEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              onClick={() => {
                close()
                item.onPick()
              }}
              className="absolute top-1/2 left-1/2 grid size-11 cursor-pointer place-items-center rounded-full bg-card transition-[transform,opacity] duration-300 ease-spring outline-none raised-2 hover:bg-lit hover:text-lit-foreground focus-visible:bg-lit focus-visible:text-lit-foreground motion-reduce:transition-none [&_svg]:size-4.5"
              style={{
                transform: `translate(-50%, -50%) ${open ? `translate(${(Math.cos(turn) * radius).toFixed(2)}px, ${(Math.sin(turn) * radius).toFixed(2)}px)` : "scale(0.4)"}`,
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${i * 20}ms` : "0ms",
              }}
            >
              {item.icon}
            </button>
          )
        })}
      </div>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen(!open)}
        className={cn(buttonVariants({ variant: "primary", size: "icon" }), "relative size-13 rounded-full raised-4 [&_svg]:size-5 [&_svg]:transition-transform", open && "[&_svg]:rotate-45")}
      >
        <Plus />
      </button>
      {open && <span aria-hidden className="pointer-events-none absolute top-full mt-3 animate-fade-in text-sm font-medium whitespace-nowrap">{items[at]?.label}</span>}
    </div>
  )
}
