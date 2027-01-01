"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"

import { cn } from "@/lib/utils"

type Card = { id: string; title: string }
export type KanbanColumn<T extends Card = Card> = { id: string; title: string; cards: T[] }
type Drag = { id: string; dx: number; dy: number; x: number; y: number; width: number; height: number; to: { column: number; index: number } }

export function Kanban<T extends Card>({
  columns,
  onColumnsChange,
  children = (card) => card.title,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  columns: KanbanColumn<T>[]
  onColumnsChange: (columns: KanbanColumn<T>[]) => void
  children?: (card: T) => React.ReactNode
}) {
  const board = React.useRef<HTMLDivElement>(null)
  const focus = React.useRef<string>(undefined)
  const [drag, setDrag] = React.useState<Drag>()
  const [said, setSaid] = React.useState("")

  // A card in a new column is a new element, so the focus has to follow it.
  React.useEffect(() => {
    if (!focus.current) return
    board.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(focus.current)}"] button`)?.focus()
    focus.current = undefined
  })

  /** index counts the cards of the new column without the moved one. */
  function move(id: string, column: number, index: number) {
    const card = columns.flatMap((c) => c.cards).find((c) => c.id === id)
    if (!card || !columns[column]) return
    const next = columns.map((c) => ({ ...c, cards: c.cards.filter((k) => k.id !== id) }))
    const place = Math.min(next[column].cards.length, Math.max(0, index))
    next[column].cards.splice(place, 0, card)
    onColumnsChange(next)
    setSaid(`${card.title}, ${columns[column].title}, ${place + 1} of ${next[column].cards.length}`)
  }

  function target(x: number, y: number, id: string, old?: Drag["to"]) {
    const lists = [...board.current!.querySelectorAll<HTMLElement>("[data-column]")]
    const column = lists.findIndex((el) => {
      const box = el.getBoundingClientRect()
      return x >= box.left && x <= box.right && y >= box.top - 40 && y <= box.bottom + 40
    })
    if (column < 0) return old!
    const others = [...lists[column].querySelectorAll<HTMLElement>("[data-card]")].filter((el) => el.dataset.card !== id)
    const index = others.filter((el) => {
      const box = el.getBoundingClientRect()
      return y > box.top + box.height / 2
    }).length
    return { column, index }
  }

  const slot = drag && <li key="slot" aria-hidden className="rounded-xl bg-well carved" style={{ height: drag.height }} />

  return (
    <>
      <div ref={board} data-slot="kanban" className={cn("grid w-full auto-cols-[minmax(13rem,1fr)] grid-flow-col gap-4 overflow-x-auto p-2 pb-6", className)} {...props}>
        {columns.map((column, c) => {
          const rest = column.cards.filter((card) => card.id !== drag?.id)
          return (
            <section key={column.id} data-column aria-label={column.title} className="grid min-w-0 content-start gap-3 rounded-2xl bg-secondary/60 p-3">
              <h3 className="flex justify-between px-1.5 pt-0.5 text-sm font-semibold">
                {column.title}
                <span className="font-normal text-muted-foreground tabular-nums">{column.cards.length}</span>
              </h3>
              <ul className="grid min-h-14 content-start gap-2.5">
                {column.cards.map((card, i) => {
                  const held = drag?.id === card.id
                  const before = drag?.to.column === c && !held && rest.indexOf(card) === drag.to.index
                  return (
                    <React.Fragment key={card.id}>
                      {before && slot}
                      <li
                        data-card={card.id}
                        style={held ? { position: "fixed", left: drag.x - drag.dx, top: drag.y - drag.dy, width: drag.width } : undefined}
                        className={cn("flex items-start gap-1 rounded-xl bg-card py-2.5 pr-3.5 pl-1 text-sm raised-2", held && "z-50 rotate-1 raised-8")}
                      >
                        <button
                          type="button"
                          aria-label={`Move ${card.title}`}
                          aria-roledescription="draggable"
                          onPointerDown={(e) => {
                            if (e.button !== 0) return
                            e.currentTarget.setPointerCapture(e.pointerId)
                            const box = e.currentTarget.closest("li")!.getBoundingClientRect()
                            setDrag({ id: card.id, dx: e.clientX - box.left, dy: e.clientY - box.top, x: e.clientX, y: e.clientY, width: box.width, height: box.height, to: { column: c, index: i } })
                          }}
                          onPointerMove={(e) => held && setDrag({ ...drag, x: e.clientX, y: e.clientY, to: target(e.clientX, e.clientY, card.id, drag.to) })}
                          onPointerUp={() => {
                            if (!held) return
                            setDrag(undefined)
                            if (drag.to.column !== c || drag.to.index !== i) move(card.id, drag.to.column, drag.to.index)
                          }}
                          onPointerCancel={() => setDrag(undefined)}
                          onKeyDown={(e) => {
                            const to = { ArrowUp: [c, i - 1], ArrowDown: [c, i + 1], ArrowLeft: [c - 1, i], ArrowRight: [c + 1, i] }[e.key]
                            if (!to) return
                            e.preventDefault()
                            if (!columns[to[0]] || to[1] < 0) return
                            focus.current = card.id
                            move(card.id, to[0], to[1])
                          }}
                          className="grid size-7 shrink-0 cursor-grab touch-none place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
                        >
                          <GripVertical className="size-4" />
                        </button>
                        <div className="min-w-0 flex-1 pt-1">{children(card)}</div>
                      </li>
                    </React.Fragment>
                  )
                })}
                {drag?.to.column === c && drag.to.index >= rest.length && slot}
              </ul>
            </section>
          )
        })}
      </div>
      <span aria-live="polite" className="sr-only">{said}</span>
    </>
  )
}
