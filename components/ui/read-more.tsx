"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function ReadMore({
  lines = 3,
  more = "Read more",
  less = "Show less",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { lines?: number; more?: string; less?: string }) {
  const id = React.useId()
  const box = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(false)
  const [long, setLong] = React.useState(false)

  React.useEffect(() => {
    const el = box.current
    if (!el || open) return
    const watch = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1))
    watch.observe(el)
    return () => watch.disconnect()
  }, [open])

  return (
    <div data-slot="read-more" className={cn("grid justify-items-start gap-2 text-sm leading-relaxed", className)} {...props}>
      <div ref={box} id={id} className={cn(!open && "line-clamp-(--lines)")} style={{ "--lines": lines } as React.CSSProperties}>
        {children}
      </div>
      {(long || open) && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="cursor-pointer rounded font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        >
          {open ? less : more}
        </button>
      )}
    </div>
  )
}
