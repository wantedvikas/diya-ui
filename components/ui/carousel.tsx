"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Native scroll snapping, so swipe, trackpad and keyboard all work. One child is one slide. */
export function Carousel({ className, children, "aria-label": label = "Carousel", ...props }: React.ComponentProps<"section">) {
  const track = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState(0)
  const slides = React.Children.toArray(children)

  function go(i: number) {
    const el = track.current
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" })
  }

  return (
    <section aria-roledescription="carousel" aria-label={label} data-slot="carousel" className={cn("grid w-full gap-3", className)} {...props}>
      <div className="rounded-2xl bg-card p-2 raised-4">
        <div
          ref={track}
          tabIndex={0}
          onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
        >
          {slides.map((slide, i) => (
            <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} className="w-full shrink-0 snap-center">
              {slide}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Button size="icon-sm" aria-label="Previous slide" disabled={at === 0} onClick={() => go(at - 1)}>
          <ArrowLeft />
        </Button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === at}
              onClick={() => go(i)}
              className="group cursor-pointer rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="block h-1.5 w-1.5 rounded-full bg-muted-foreground/40 transition-[width] group-aria-current:w-5 group-aria-current:bg-lit" />
            </button>
          ))}
        </div>
        <Button size="icon-sm" aria-label="Next slide" disabled={at === slides.length - 1} onClick={() => go(at + 1)}>
          <ArrowRight />
        </Button>
      </div>
    </section>
  )
}
