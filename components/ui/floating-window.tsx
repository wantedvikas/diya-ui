"use client"

import * as React from "react"
import { Minus, Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"

const MIN = { width: 180, height: 110 }
const BAR = 40

/** Lives inside the nearest parent with a position, and cannot leave it. */
export function FloatingWindow({
  title,
  defaultPosition = { x: 16, y: 16 },
  defaultSize = { width: 280, height: 200 },
  onClose,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  defaultPosition?: { x: number; y: number }
  defaultSize?: { width: number; height: number }
  onClose?: () => void
}) {
  const root = React.useRef<HTMLElement>(null)
  const [box, setBox] = React.useState({ ...defaultPosition, ...defaultSize })
  const [folded, setFolded] = React.useState(false)
  const [drag, setDrag] = React.useState<{ kind: "move" | "size"; x: number; y: number; from: typeof box }>()

  function place(kind: "move" | "size", from: typeof box, dx: number, dy: number) {
    const room = (root.current?.offsetParent ?? document.documentElement) as HTMLElement
    const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n))
    if (kind === "move") setBox({ ...from, x: clamp(from.x + dx, 0, room.clientWidth - from.width), y: clamp(from.y + dy, 0, room.clientHeight - (folded ? BAR : from.height)) })
    else setBox({ ...from, width: clamp(from.width + dx, MIN.width, room.clientWidth - from.x), height: clamp(from.height + dy, MIN.height, room.clientHeight - from.y) })
  }
  const grip = (kind: "move" | "size") => ({
    onPointerDown: (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest("[data-control]")) return
      e.currentTarget.setPointerCapture(e.pointerId)
      setDrag({ kind, x: e.clientX, y: e.clientY, from: box })
    },
    onPointerMove: (e: React.PointerEvent) => drag?.kind === kind && place(kind, drag.from, e.clientX - drag.x, e.clientY - drag.y),
    onPointerUp: () => setDrag(undefined),
    onPointerCancel: () => setDrag(undefined),
    onKeyDown: (e: React.KeyboardEvent) => {
      const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
      if (!by || e.target !== e.currentTarget) return
      e.preventDefault()
      place(kind, box, by[0] * 10, by[1] * 10)
    },
  })
  const control = "grid size-7 cursor-pointer place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"

  return (
    <section
      ref={root}
      data-slot="floating-window"
      aria-label={title}
      className={cn("absolute z-20 flex flex-col overflow-hidden rounded-xl bg-popover text-sm text-popover-foreground floating", className)}
      style={{ left: box.x, top: box.y, width: box.width, height: folded ? BAR : box.height, maxWidth: "100%" }}
      {...props}
    >
      <div
        tabIndex={0}
        role="group"
        aria-label={`Move ${title} with the arrow keys`}
        className="flex h-10 shrink-0 cursor-grab touch-none items-center gap-1 rounded-xl pr-1.5 pl-4 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
        {...grip("move")}
      >
        <span className="flex-1 truncate font-medium">{title}</span>
        <button type="button" data-control aria-expanded={!folded} aria-label={folded ? "Unfold" : "Fold"} onClick={() => setFolded(!folded)} className={control}>{folded ? <Plus className="size-3.5" /> : <Minus className="size-3.5" />}</button>
        {onClose && <button type="button" data-control aria-label="Close" onClick={onClose} className={control}><X className="size-3.5" /></button>}
      </div>
      {!folded && (
        <>
          <div className="mx-1.5 mb-1.5 min-h-0 flex-1 overflow-auto rounded-lg bg-card p-3.5 raised-1">{children}</div>
          <div
            tabIndex={0}
            role="group"
            aria-label={`Resize ${title} with the arrow keys`}
            className="absolute right-0 bottom-0 size-6 cursor-nwse-resize touch-none rounded-br-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            {...grip("size")}
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-full stroke-muted-foreground" strokeWidth={1.5} strokeLinecap="round"><path d="M18 10 10 18M18 15l-3 3" /></svg>
          </div>
        </>
      )}
    </section>
  )
}
