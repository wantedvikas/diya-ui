"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"

export function EditorTabs({
  tabs,
  value,
  onValueChange,
  onClose,
  onAdd,
  "aria-label": label = "Open files",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  tabs: { id: string; label: string; changed?: boolean }[]
  value: string
  onValueChange: (id: string) => void
  onClose?: (id: string) => void
  onAdd?: () => void
}) {
  const row = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const tab = row.current?.querySelector<HTMLElement>("[aria-selected=true]")?.parentElement
    if (tab && row.current) row.current.scrollLeft = Math.min(tab.offsetLeft - 8, Math.max(row.current.scrollLeft, tab.offsetLeft + tab.offsetWidth + 8 - row.current.clientWidth))
  }, [value])

  function close(id: string) {
    const i = tabs.findIndex((t) => t.id === id)
    const next = tabs[i + 1] ?? tabs[i - 1]
    if (id === value && next) onValueChange(next.id)
    onClose?.(id)
  }

  return (
    <div data-slot="editor-tabs" className={cn("grid w-full grid-cols-[minmax(0,max-content)_auto] items-center justify-start gap-1 rounded-xl bg-well p-1 text-[13px] carved", className)} {...props}>
      <div
        ref={row}
        role="tablist"
        aria-label={label}
        className="relative flex min-w-0 gap-0.5 overflow-x-auto p-0.5 [scrollbar-width:none]"
        onKeyDown={(e) => {
          const i = tabs.findIndex((t) => t.id === value)
          const to = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key]
          const gone = e.key === "Delete" && onClose && tabs[i]
          if (to === undefined && !gone) return
          e.preventDefault()
          if (gone) close(gone.id)
          else onValueChange(tabs[to!].id)
          requestAnimationFrame(() => row.current?.querySelector<HTMLElement>("[aria-selected=true]")?.focus())
        }}
      >
        {tabs.map((tab) => {
          const on = tab.id === value
          return (
            <div
              key={tab.id}
              role="presentation"
              onAuxClick={(e) => e.button === 1 && onClose && close(tab.id)}
              className={cn("group/tab relative flex h-8 shrink-0 items-center rounded-lg transition-colors", on ? "bg-card raised-1" : "text-muted-foreground hover:text-foreground")}
            >
              <button
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => onValueChange(tab.id)}
                className={cn("h-full max-w-44 cursor-pointer truncate rounded-lg pl-3 font-medium focus-visible:outline-2 focus-visible:outline-ring", onClose || tab.changed ? "pr-8" : "pr-3")}
              >
                {tab.label}{tab.changed && <span className="sr-only">, not saved</span>}
              </button>
              {tab.changed && <span aria-hidden className={cn("absolute right-3 size-2 rounded-full bg-lit", onClose && "group-hover/tab:hidden")} />}
              {onClose && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`Close ${tab.label}`}
                  onClick={() => close(tab.id)}
                  className={cn("absolute right-1 grid size-6 cursor-pointer place-items-center rounded-md hover:bg-accent", tab.changed ? "opacity-0 group-hover/tab:opacity-100" : !on && "opacity-0 group-hover/tab:opacity-100 pointer-coarse:opacity-100")}
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          )
        })}
      </div>
      {onAdd && <button type="button" aria-label="New file" onClick={onAdd} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"><Plus className="size-4" /></button>}
    </div>
  )
}
