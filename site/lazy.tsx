"use client"

import { useEffect, useRef, useState } from "react"

/** Shows its children once they are close to the screen, so a page full of previews opens fast. */
export function Lazy({ children }: { children: React.ReactNode }) {
  const [near, setNear] = useState(false)
  const mark = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!mark.current) return
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "80px" })
    watch.observe(mark.current)
    return () => watch.disconnect()
  }, [])

  return near ? children : <span ref={mark} className="size-px" />
}
