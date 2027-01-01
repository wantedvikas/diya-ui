"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"

function Value({ value }: { value: unknown }) {
  const look = typeof value === "string" ? "text-chart-4" : typeof value === "number" ? "text-chart-2" : "text-lit"
  return <span className={cn("break-all", look)}>{JSON.stringify(value) ?? "undefined"}</span>
}

function Node({ name, value, level, open: levels }: { name?: string; value: unknown; level: number; open: number }) {
  const [open, setOpen] = React.useState(level < levels)
  const label = name !== undefined && <span className="font-medium">{name}<span className="text-muted-foreground">:{"\u00a0"}</span></span>
  if (typeof value !== "object" || value === null)
    return <li className="py-0.5 pl-5">{label}<Value value={value} /></li>

  const list = Array.isArray(value)
  const entries = Object.entries(value)
  const [start, end] = list ? "[]" : "{}"
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        disabled={!entries.length}
        onClick={() => setOpen(!open)}
        className="flex cursor-pointer items-center rounded py-0.5 pr-2 text-left hover:bg-card focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default"
      >
        <ChevronRight aria-hidden className={cn("mr-1 size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-90", !entries.length && "invisible")} />
        {label}
        <span className="text-muted-foreground">
          {start}
          {(!open || !entries.length) && <>{entries.length > 0 && ` ${entries.length} ${entries.length === 1 ? "item" : "items"} `}{end}</>}
        </span>
      </button>
      {open && entries.length > 0 && (
        <>
          <ul className="ml-[7px] border-l pl-2">
            {entries.map(([key, child]) => <Node key={key} name={key} value={child} level={level + 1} open={levels} />)}
          </ul>
          <span aria-hidden className="pl-5 text-muted-foreground">{end}</span>
        </>
      )}
    </li>
  )
}

export function JsonViewer({ data, open = 2, className, ...props }: React.ComponentProps<"div"> & { data: unknown; open?: number }) {
  return (
    <div data-slot="json-viewer" className={cn("relative w-full rounded-xl bg-well p-4 pr-13 font-mono text-[13px] leading-relaxed carved", className)} {...props}>
      <CopyButton size="icon-sm" value={JSON.stringify(data, null, 2) ?? ""} className="absolute top-3 right-3" />
      <ul><Node value={data} level={0} open={open} /></ul>
    </div>
  )
}
