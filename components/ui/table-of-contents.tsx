"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function TableOfContents({
  items,
  container,
  className,
  ...props
}: React.ComponentProps<"nav"> & { items: { id: string; label: string; level?: 1 | 2 }[]; container?: React.RefObject<HTMLElement | null> }) {
  const [at, setAt] = React.useState<string | undefined>(items[0]?.id)
  const ids = items.map((item) => item.id).join(" ")

  React.useEffect(() => {
    const box = container?.current
    const source = box ?? window
    const read = () => {
      const top = (box?.getBoundingClientRect().top ?? 0) + 96
      const { scrollTop, scrollHeight, clientHeight } = box ?? document.documentElement
      const heads = ids.split(" ").filter((id) => document.getElementById(id))
      // The last heading that passed the top. At the very end the last one counts, even if it sits low.
      const end = scrollTop + clientHeight >= scrollHeight - 2
      setAt(end ? heads.at(-1) : (heads.findLast((id) => document.getElementById(id)!.getBoundingClientRect().top <= top) ?? heads[0]))
    }
    read()
    source.addEventListener("scroll", read, { passive: true })
    return () => source.removeEventListener("scroll", read)
  }, [ids, container])

  return (
    <nav data-slot="table-of-contents" aria-label="On this page" className={cn("text-sm", className)} {...props}>
      <ul className="border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={at === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 border-transparent py-1.5 pr-2 pl-4 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current]:border-lit aria-[current]:font-medium aria-[current]:text-foreground",
                item.level === 2 && "pl-8"
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
