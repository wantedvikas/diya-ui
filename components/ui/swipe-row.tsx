"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const ONE = 76

export function SwipeRow({
  actions,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { actions: { label: string; icon: React.ReactNode; onPick: () => void; danger?: boolean }[] }) {
  const wide = actions.length * ONE
  const [x, setX] = React.useState(0)
  const [drag, setDrag] = React.useState<{ x: number; from: number; moved: boolean }>()

  return (
    <div
      data-slot="swipe-row"
      className={cn("relative w-full overflow-hidden bg-well", className)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setX(0)}
      {...props}
    >
      <div className="absolute inset-y-0 right-0 flex gap-1.5 p-1.5" style={{ width: wide }}>
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            // With the keyboard the row opens as soon as you reach a button behind it.
            onFocus={() => setX(-wide)}
            onClick={() => {
              setX(0)
              action.onPick()
            }}
            className={cn(
              "grid flex-1 cursor-pointer content-center justify-items-center gap-1 rounded-xl text-xs font-medium raised-2 focus-visible:outline-2 focus-visible:outline-ring active:pressed-1 [&_svg]:size-4.5",
              action.danger ? "bg-destructive text-background [--hi:rgba(255,255,255,0.3)]" : "bg-card"
            )}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
      <div
        onPointerDown={(e) => e.button === 0 && setDrag({ x: e.clientX, from: x, moved: false })}
        onPointerMove={(e) => {
          if (!drag) return
          const by = e.clientX - drag.x
          if (!drag.moved) {
            if (Math.abs(by) < 6) return
            e.currentTarget.setPointerCapture(e.pointerId)
            setDrag({ ...drag, moved: true })
          }
          const to = drag.from + by
          setX(to > 0 ? 0 : to < -wide ? -wide + (to + wide) * 0.2 : to) // past the end it pulls back
        }}
        onPointerUp={() => {
          // A flick by a quarter is enough, in the direction it moved.
          if (drag?.moved) setX(x < drag.from ? (x < drag.from - wide / 4 ? -wide : drag.from) : x > drag.from + wide / 4 ? 0 : drag.from)
          else setX(0)
          setDrag(undefined)
        }}
        onPointerCancel={() => {
          setX(0)
          setDrag(undefined)
        }}
        className={cn("relative touch-pan-y bg-card select-none raised-1", !drag?.moved && "transition-transform duration-300 ease-spring motion-reduce:transition-none")}
        style={{ transform: `translateX(${x}px)` }}
      >
        {children}
      </div>
    </div>
  )
}
