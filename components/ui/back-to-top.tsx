"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"

import { cn } from "@/lib/utils"

export function BackToTop({
  container,
  after = 200,
  className,
  ...props
}: React.ComponentProps<"button"> & { container?: React.RefObject<HTMLElement | null>; after?: number }) {
  const [{ part, show }, set] = React.useState({ part: 0, show: false })

  React.useEffect(() => {
    const box = container?.current ?? document.documentElement
    const source = container?.current ?? window
    const read = () => set({ part: box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight), show: box.scrollTop > after })
    read()
    source.addEventListener("scroll", read, { passive: true })
    return () => source.removeEventListener("scroll", read)
  }, [container, after])

  return (
    <button
      type="button"
      data-slot="back-to-top"
      aria-label="Back to top"
      inert={!show}
      onClick={() => {
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
        ;(container?.current ?? window).scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })
      }}
      className={cn(
        "z-30 grid size-12 cursor-pointer place-items-center rounded-full bg-card transition-[opacity,scale,translate,box-shadow] duration-200 raised-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:pressed-2",
        container ? "absolute right-4 bottom-4" : "fixed right-5 bottom-5",
        !show && "scale-75 opacity-0",
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 -rotate-90" fill="none" strokeWidth={3}>
        <circle cx={24} cy={24} r={20} stroke="var(--well)" />
        <circle cx={24} cy={24} r={20} stroke="var(--lit)" strokeLinecap="round" pathLength={100} strokeDasharray={`${part * 100} 100`} />
      </svg>
      <ArrowUp className="size-4.5" />
    </button>
  )
}
