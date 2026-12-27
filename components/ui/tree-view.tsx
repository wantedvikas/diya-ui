"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type TreeItem = { id: string; label: string; icon?: React.ReactNode; children?: TreeItem[] }

export function TreeView({
  items,
  defaultExpanded = [],
  selected,
  onSelect,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "onSelect"> & {
  items: TreeItem[]
  defaultExpanded?: string[]
  selected?: string
  onSelect?: (id: string) => void
}) {
  const [open, setOpen] = React.useState(() => new Set(defaultExpanded))
  const [inner, setInner] = React.useState<string>()
  const [focused, setFocused] = React.useState(items[0]?.id)
  const root = React.useRef<HTMLUListElement>(null)
  const current = selected ?? inner

  const rows: { item: TreeItem; level: number; parent?: string }[] = []
  const walk = (list: TreeItem[], level: number, parent?: string) =>
    list.forEach((item) => {
      rows.push({ item, level, parent })
      if (item.children && open.has(item.id)) walk(item.children, level + 1, item.id)
    })
  walk(items, 1)

  function toggle(id: string, to = !open.has(id)) {
    const next = new Set(open)
    if (to) next.add(id)
    else next.delete(id)
    setOpen(next)
  }
  function focus(id?: string) {
    if (!id) return
    setFocused(id)
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus()
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const { item, parent } = rows[index]
    const isOpen = open.has(item.id)
    const actions: Record<string, () => void> = {
      ArrowDown: () => focus(rows[index + 1]?.item.id),
      ArrowUp: () => focus(rows[index - 1]?.item.id),
      ArrowRight: () => (item.children && !isOpen ? toggle(item.id, true) : item.children && focus(rows[index + 1]?.item.id)),
      ArrowLeft: () => (item.children && isOpen ? toggle(item.id, false) : focus(parent)),
      Home: () => focus(rows[0].item.id),
      End: () => focus(rows[rows.length - 1].item.id),
      Enter: () => pick(item),
      " ": () => pick(item),
    }
    if (!actions[e.key]) return
    e.preventDefault()
    actions[e.key]()
  }

  function pick(item: TreeItem) {
    setFocused(item.id)
    if (item.children) toggle(item.id)
    setInner(item.id)
    onSelect?.(item.id)
  }

  return (
    <ul ref={root} role="tree" data-slot="tree-view" className={cn("grid w-full gap-0.5 text-sm", className)} {...props}>
      {rows.map(({ item, level }, i) => (
        <li
          key={item.id}
          role="treeitem"
          data-id={item.id}
          aria-level={level}
          aria-expanded={item.children ? open.has(item.id) : undefined}
          aria-selected={current === item.id}
          tabIndex={focused === item.id ? 0 : -1}
          onClick={() => pick(item)}
          onKeyDown={(e) => onKeyDown(e, i)}
          style={{ paddingLeft: (level - 1) * 20 + 8 }}
          className="group flex h-8 animate-fade-in cursor-pointer items-center gap-2 rounded-md pr-3 select-none hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring aria-selected:font-medium aria-selected:bg-well aria-selected:carved [&_svg]:size-4 [&_svg]:shrink-0"
        >
          <ChevronRight className={cn("text-muted-foreground transition-transform group-aria-expanded:rotate-90", !item.children && "invisible")} />
          {item.icon}
          <span className="truncate">{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
