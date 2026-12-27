"use client"

import * as React from "react"
import { ChevronRight, Ellipsis } from "lucide-react"

import { cn } from "@/lib/utils"

type Crumb = { label: React.ReactNode; href?: string }

export function Breadcrumb({ items, max = Infinity, className, ...props }: React.ComponentProps<"nav"> & { items: Crumb[]; max?: number }) {
  const [all, setAll] = React.useState(false)
  const cut = !all && items.length > max
  const shown = cut ? [items[0], null, ...items.slice(items.length - Math.max(1, max - 1))] : items

  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumb" className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-4">
        {shown.map((item, i) => {
          const last = i === shown.length - 1
          return (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden className="opacity-60" />}
              {item === null ? (
                <button type="button" aria-label="Show the hidden levels" onClick={() => setAll(true)} className="cursor-pointer rounded-md p-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                  <Ellipsis />
                </button>
              ) : last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={cn("flex items-center gap-1.5", last && "font-medium text-foreground")}>
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="flex items-center gap-1.5 rounded-md px-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                  {item.label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
