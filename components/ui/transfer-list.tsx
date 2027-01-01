"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

type Item = { id: string; label: string }

export function TransferList({
  items,
  value,
  defaultValue = [],
  onValueChange,
  titles = ["Available", "Chosen"],
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  items: Item[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  titles?: [string, string]
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [ticked, setTicked] = React.useState<string[]>([])
  const chosen = value ?? inner
  const left = items.filter((i) => !chosen.includes(i.id))
  const right = items.filter((i) => chosen.includes(i.id))
  const marked = (list: Item[]) => list.filter((i) => ticked.includes(i.id)).map((i) => i.id)

  function move(ids: string[], to: "left" | "right") {
    const next = to === "right" ? [...chosen, ...ids] : chosen.filter((id) => !ids.includes(id))
    setInner(next)
    onValueChange?.(next)
    setTicked(ticked.filter((id) => !ids.includes(id)))
  }

  const list = (title: string, rows: Item[]) => {
    const on = marked(rows)
    return (
      <div role="group" aria-label={title} className="grid h-64 min-w-0 flex-1 grid-rows-[auto_1fr] rounded-2xl bg-card raised-4">
        <label className="flex cursor-pointer items-center gap-3 border-b px-4 py-3 text-sm font-medium">
          <Checkbox
            disabled={!rows.length}
            checked={on.length === 0 ? false : on.length === rows.length || "indeterminate"}
            onCheckedChange={(all) => setTicked([...ticked.filter((id) => !rows.some((r) => r.id === id)), ...(all === true ? rows.map((r) => r.id) : [])])}
          />
          {title}
          <span className="ml-auto text-[13px] font-normal text-muted-foreground tabular-nums">{on.length ? `${on.length} of ${rows.length}` : rows.length}</span>
        </label>
        <ul className="overflow-y-auto p-2">
          {rows.map(({ id, label }) => (
            <li key={id}>
              <label className="flex animate-fade-in cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-accent">
                <Checkbox checked={ticked.includes(id)} onCheckedChange={(on) => setTicked(on ? [...ticked, id] : ticked.filter((t) => t !== id))} />
                {label}
              </label>
            </li>
          ))}
          {!rows.length && <li className="py-10 text-center text-sm text-muted-foreground">Empty</li>}
        </ul>
      </div>
    )
  }

  return (
    <div data-slot="transfer-list" className={cn("flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center", className)} {...props}>
      {list(titles[0], left)}
      <div className="flex justify-center gap-3 max-sm:[&_svg]:rotate-90 sm:flex-col">
        <Button size="icon" aria-label={`Move to ${titles[1]}`} disabled={!marked(left).length} onClick={() => move(marked(left), "right")}>
          <ChevronRight />
        </Button>
        <Button size="icon" aria-label={`Move to ${titles[0]}`} disabled={!marked(right).length} onClick={() => move(marked(right), "left")}>
          <ChevronLeft />
        </Button>
      </div>
      {list(titles[1], right)}
    </div>
  )
}
