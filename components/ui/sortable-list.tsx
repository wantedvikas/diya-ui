"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"

import { cn } from "@/lib/utils"

const GAP = 10
type Drag = { from: number; to: number; y: number; dropping: boolean }

/** Drag rows by the handle, or focus a handle and press the up and down arrows. */
export function SortableList<T extends { id: string; label: string }>({
  items,
  onItemsChange,
  children = (item) => item.label,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  items: T[]
  onItemsChange: (items: T[]) => void
  children?: (item: T) => React.ReactNode
}) {
  const list = React.useRef<HTMLUListElement>(null)
  const start = React.useRef<{ y: number; rows: { top: number; height: number }[] }>(undefined)
  const [drag, setDrag] = React.useState<Drag>()
  const [said, setSaid] = React.useState("")

  function move(from: number, to: number) {
    if (to < 0 || to >= items.length || from === to) return
    const next = [...items]
    next.splice(to, 0, ...next.splice(from, 1))
    onItemsChange(next)
    setSaid(`${items[from].label}, now ${to + 1} of ${items.length}`)
  }

  function grab(e: React.PointerEvent, from: number) {
    if (e.button !== 0 || drag) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const rows = Array.from(list.current!.children, (row) => ({ top: (row as HTMLElement).offsetTop, height: (row as HTMLElement).offsetHeight }))
    start.current = { y: e.clientY, rows }
    setDrag({ from, to: from, y: 0, dropping: false })
  }

  function follow(e: React.PointerEvent) {
    if (!drag || drag.dropping) return
    const { rows, y: startY } = start.current!
    const y = e.clientY - startY
    const { from } = drag
    const top = rows[from].top + y
    const bottom = top + rows[from].height
    // The new place is as many rows away as the dragged edge has passed the middle of.
    const passed = rows.filter((row, i) => (i < from ? top < row.top + row.height / 2 : i > from && bottom > row.top + row.height / 2)).length
    setDrag({ ...drag, y, to: from + (y < 0 ? -passed : passed) })
  }

  function drop() {
    if (!drag || drag.dropping) return
    const { rows } = start.current!
    const { from, to } = drag
    const between = to > from ? rows.slice(from + 1, to + 1) : rows.slice(to, from)
    const y = between.reduce((sum, row) => sum + row.height + GAP, 0) * Math.sign(to - from)
    // Slide into the gap first, then change the real order. Nothing moves on screen at that moment.
    setDrag({ ...drag, y, dropping: true })
    setTimeout(() => {
      setDrag(undefined)
      move(from, to)
    }, 180)
  }

  function shift(i: number) {
    if (!drag) return 0
    const { from, to, y } = drag
    if (i === from) return y
    const by = start.current!.rows[from].height + GAP
    if (i > from && i <= to) return -by
    if (i < from && i >= to) return by
    return 0
  }

  return (
    <>
      <ul ref={list} data-slot="sortable-list" className={cn("relative grid w-full", className)} style={{ gap: GAP }} {...props}>
        {items.map((item, i) => {
          const held = drag?.from === i
          return (
            <li
              key={item.id}
              style={{ transform: drag ? `translateY(${shift(i)}px)` : undefined }}
              className={cn(
                "flex items-center gap-2 rounded-xl bg-card py-2.5 pr-4 pl-2 text-sm font-medium raised-2",
                drag && (!held || drag.dropping) && "transition-transform duration-180 ease-out",
                held && "z-10 raised-8"
              )}
            >
              <button
                type="button"
                aria-label={`Move ${item.label}`}
                onPointerDown={(e) => grab(e, i)}
                onPointerMove={follow}
                onPointerUp={drop}
                onPointerCancel={drop}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
                  e.preventDefault()
                  move(i, i + (e.key === "ArrowUp" ? -1 : 1))
                }}
                className="grid size-8 shrink-0 cursor-grab touch-none place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
              >
                <GripVertical className="size-4" />
              </button>
              <div className="min-w-0 flex-1">{children(item)}</div>
            </li>
          )
        })}
      </ul>
      <span aria-live="polite" className="sr-only">{said}</span>
    </>
  )
}
