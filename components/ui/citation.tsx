"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/** Sources often come from a model, so a link such as javascript: must never open. */
function safe(url: string) {
  try {
    const link = new URL(url)
    return /^https?:$/.test(link.protocol) ? link : undefined
  } catch {
    return undefined
  }
}

export function Citation({
  index,
  title,
  url,
  quote,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "title"> & { index: number; title: string; url: string; quote?: string }) {
  const link = safe(url)
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="citation"
          aria-label={`Source ${index}: ${title}`}
          className={cn(
            "relative mx-0.5 inline-grid h-4.5 min-w-4.5 -translate-y-px cursor-pointer place-items-center rounded-[5px] bg-card px-1 align-middle text-[11px] leading-none font-semibold tabular-nums transition-colors raised-1 after:absolute after:-inset-1.5 hover:bg-lit hover:text-lit-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-lit data-[state=open]:text-lit-foreground",
            className
          )}
          {...props}
        >
          {index}
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" className="grid gap-2.5">
        {quote && <blockquote className="border-l-2 border-lit pl-3 text-muted-foreground">{quote}</blockquote>}
        {link ? (
          <a href={link.href} target="_blank" rel="noreferrer" className="group/source flex items-center gap-2 rounded font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <span className="min-w-0 flex-1">
              <span className="block truncate group-hover/source:underline">{title}</span>
              <span className="block truncate text-[13px] font-normal text-muted-foreground">{link.hostname.replace(/^www\./, "")}</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
          </a>
        ) : (
          <span className="font-medium">{title}</span>
        )}
      </PopoverContent>
    </Popover>
  )
}
