"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export const BottomSheet = DialogPrimitive.Root
export const BottomSheetTrigger = DialogPrimitive.Trigger
export const BottomSheetClose = DialogPrimitive.Close

export function BottomSheetContent({
  title,
  snaps = [0.5, 0.9],
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & { title: string; snaps?: number[] }) {
  const [height, setHeight] = React.useState(snaps[0])
  const [drag, setDrag] = React.useState<{ y: number; from: number; moved: boolean }>()
  const close = React.useRef<HTMLButtonElement>(null)
  const sorted = [...snaps].sort((a, b) => a - b)

  function settle() {
    if (!drag) return
    setDrag(undefined)
    if (height < sorted[0] * 0.6) close.current?.click()
    else setHeight(sorted.reduce((best, s) => (Math.abs(s - height) < Math.abs(best - height) ? s : best)))
  }
  function step(by: number) {
    const next = sorted[sorted.indexOf(height) + by]
    if (next) setHeight(next)
    else if (by < 0) close.current?.click()
  }

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
      <DialogPrimitive.Content
        data-slot="bottom-sheet-content"
        aria-describedby={undefined}
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-w-lg flex-col rounded-t-3xl bg-popover text-popover-foreground outline-none floating [--slide:translateY(110%)] data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in",
          !drag && "transition-[height] duration-300 ease-spring motion-reduce:transition-none",
          className
        )}
        style={{ height: `${height * 100}dvh` }}
        {...props}
      >
        <button
          type="button"
          aria-label="Resize. Use the up and down arrow keys."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            setDrag({ y: e.clientY, from: height, moved: false })
          }}
          onPointerMove={(e) => {
            if (!drag) return
            const by = drag.y - e.clientY
            if (Math.abs(by) > 4 && !drag.moved) setDrag({ ...drag, moved: true })
            setHeight(Math.min(sorted[sorted.length - 1] + 0.02, Math.max(0.05, drag.from + by / window.innerHeight)))
          }}
          onPointerUp={() => {
            if (drag?.moved) return settle()
            setDrag(undefined)
            setHeight(sorted[(sorted.indexOf(height) + 1) % sorted.length]) // a tap goes to the next height
          }}
          onPointerCancel={settle}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
            e.preventDefault()
            step(e.key === "ArrowUp" ? 1 : -1)
          }}
          className="group/handle grid h-9 w-full shrink-0 cursor-grab touch-none place-items-center rounded-t-3xl outline-none active:cursor-grabbing"
        >
          <span className="h-1.5 w-11 rounded-full bg-well carved group-focus-visible/handle:outline-2 group-focus-visible/handle:outline-offset-4 group-focus-visible/handle:outline-ring" />
        </button>
        <DialogPrimitive.Title className="px-6 pb-4 text-lg leading-tight font-semibold">{title}</DialogPrimitive.Title>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6">{children}</div>
        <DialogPrimitive.Close ref={close} className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-3 focus-visible:right-4 focus-visible:text-sm">Close</DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
