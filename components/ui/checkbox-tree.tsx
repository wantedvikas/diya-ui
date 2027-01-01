"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"

export type CheckItem = { id: string; label: string; children?: CheckItem[] }
const leaves = (item: CheckItem): string[] => (item.children ? item.children.flatMap(leaves) : [item.id])

export function CheckboxTree({
  items,
  value,
  defaultValue = [],
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "defaultValue"> & {
  items: CheckItem[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [closed, setClosed] = React.useState<string[]>([])
  const current = value ?? inner

  function toggle(ids: string[], on: boolean) {
    const rest = current.filter((id) => !ids.includes(id))
    const next = on ? [...rest, ...ids] : rest
    setInner(next)
    onValueChange?.(next)
  }

  const row = (item: CheckItem) => {
    const ids = leaves(item)
    const on = ids.filter((id) => current.includes(id)).length
    const open = !closed.includes(item.id)
    return (
      <li key={item.id}>
        <div className="flex items-center gap-1">
          {item.children ? (
            <button
              type="button"
              aria-label={`${open ? "Close" : "Open"} ${item.label}`}
              aria-expanded={open}
              onClick={() => setClosed(open ? [...closed, item.id] : closed.filter((id) => id !== item.id))}
              className="grid size-7 cursor-pointer place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ChevronRight className={cn("size-4 transition-transform", open && "rotate-90")} />
            </button>
          ) : (
            <span className="w-7" />
          )}
          <label className={cn("flex flex-1 cursor-pointer items-center gap-3 rounded-md px-1.5 py-1.5", item.children && "font-medium")}>
            <Checkbox checked={on === 0 ? false : on === ids.length || "indeterminate"} onCheckedChange={(next) => toggle(ids, next === true)} />
            {item.label}
            {item.children && <span className="ml-auto text-[13px] font-normal text-muted-foreground tabular-nums">{on}/{ids.length}</span>}
          </label>
        </div>
        {item.children && open && <ul className="ml-3.5 animate-fade-in border-l pl-3.5">{item.children.map(row)}</ul>}
      </li>
    )
  }

  return <ul data-slot="checkbox-tree" className={cn("grid w-full text-sm", className)} {...props}>{items.map(row)}</ul>
}
