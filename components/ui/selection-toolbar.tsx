"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function SelectionToolbar({
  actions,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { actions: { label: string; icon: React.ReactNode; onPick: (text: string) => void }[] }) {
  const root = React.useRef<HTMLDivElement>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState<{ x: number; y: number; below: boolean; text: string }>()

  React.useEffect(() => {
    function read() {
      // Focus on a button of the bar can empty the selection. The bar has to stay for the click.
      if (bar.current?.contains(document.activeElement)) return
      const picked = window.getSelection()
      const text = picked?.toString().trim()
      const box = root.current
      if (!picked?.rangeCount || !text || !box || !box.contains(picked.getRangeAt(0).commonAncestorContainer)) return setAt(undefined)
      const words = picked.getRangeAt(0).getBoundingClientRect()
      const room = box.getBoundingClientRect()
      const half = actions.length * 20 + 8
      const below = words.top < 60
      setAt({ x: Math.min(Math.max(half, words.left + words.width / 2 - room.left), Math.max(half, room.width - half)), y: (below ? words.bottom : words.top) - room.top, below, text })
    }
    document.addEventListener("selectionchange", read)
    return () => document.removeEventListener("selectionchange", read)
  }, [actions.length])

  return (
    <div
      ref={root}
      data-slot="selection-toolbar"
      className={cn("relative", className)}
      onKeyDown={(e) => e.key === "Escape" && window.getSelection()?.removeAllRanges()}
      {...props}
    >
      {children}
      {at && (
        <div
          ref={bar}
          role="toolbar"
          aria-label="Selected text"
          className="absolute z-30 flex w-max animate-fade-in rounded-xl bg-popover p-1 text-popover-foreground floating"
          style={{ left: at.x, top: at.y, transform: `translate(-50%, ${at.below ? "10px" : "calc(-100% - 10px)"})` }}
        >
          {actions.map(({ label, icon, onPick }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              onPointerDown={(e) => e.preventDefault()} // keeps the words selected
              onClick={(e) => {
                onPick(at.text)
                e.currentTarget.blur()
                window.getSelection()?.removeAllRanges()
                setAt(undefined)
              }}
              className="grid size-10 cursor-pointer place-items-center rounded-lg hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring [&_svg]:size-4"
            >
              {icon}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
