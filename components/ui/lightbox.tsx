"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

export function Lightbox({ images, className, ...props }: React.ComponentProps<"ul"> & { images: { src: string; alt: string; thumb?: string }[] }) {
  const [at, setAt] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const start = React.useRef(0)
  const opener = React.useRef<HTMLElement>(null)
  const image = images[at]
  const go = (by: number) => setAt((at + by + images.length) % images.length)

  return (
    <>
      <ul data-slot="lightbox" className={cn("grid w-full grid-cols-3 gap-3", className)} {...props}>
        {images.map(({ src, alt, thumb }, i) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`Open ${alt}`}
              onClick={(e) => {
                opener.current = e.currentTarget
                setAt(i)
                setOpen(true)
              }}
              className="block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl bg-card p-1 transition-[box-shadow,translate] duration-150 raised-2 hover:raised-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:pressed-1"
            >
              <img src={thumb ?? src} alt="" loading="lazy" className="size-full rounded-lg object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault()
            opener.current?.focus()
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1)
            if (e.key === "ArrowRight") go(1)
          }}
          className="max-w-3xl gap-3 p-2.5"
        >
          <div
            className="overflow-hidden rounded-xl bg-well touch-pan-y"
            onPointerDown={(e) => (start.current = e.clientX)}
            onPointerUp={(e) => Math.abs(e.clientX - start.current) > 50 && go(e.clientX < start.current ? 1 : -1)}
          >
            <img key={image?.src} src={image?.src} alt={image?.alt} draggable={false} className="max-h-[72dvh] w-full animate-fade-in object-contain select-none" />
          </div>
          <div className="flex items-center gap-2 pl-2 text-sm">
            <DialogTitle className="min-w-0 flex-1 truncate text-sm">{image?.alt}</DialogTitle>
            <span aria-live="polite" className="px-2 text-muted-foreground tabular-nums">{at + 1} / {images.length}</span>
            <Button size="icon-sm" aria-label="Back" onClick={() => go(-1)}><ChevronLeft /></Button>
            <Button size="icon-sm" aria-label="Next" onClick={() => go(1)}><ChevronRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
