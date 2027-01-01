"use client"

import * as React from "react"
import { ArrowDown, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const levels = { info: "text-muted-foreground", warning: "text-warning", error: "text-destructive" }
export type LogLine = { time: string; level: keyof typeof levels; text: string }
const names = { info: "Info", warning: "Warning", error: "Error" }

export function LogViewer({
  lines,
  height = 280,
  "aria-label": label = "Log",
  className,
  ...props
}: React.ComponentProps<"div"> & { lines: LogLine[]; height?: number }) {
  const [search, setSearch] = React.useState("")
  const [shown, setShown] = React.useState<string[]>(Object.keys(levels))
  const [follow, setFollow] = React.useState(true)
  const box = React.useRef<HTMLDivElement>(null)
  const typed = search.trim().toLowerCase()
  const found = lines.filter((l) => shown.includes(l.level) && l.text.toLowerCase().includes(typed))

  React.useLayoutEffect(() => {
    if (follow && box.current) box.current.scrollTop = box.current.scrollHeight
  }, [follow, found.length])

  return (
    <div data-slot="log-viewer" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3.5 rounded-2xl bg-card p-3.5 raised-4", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3">
        <InputGroup className="min-w-40 flex-1">
          <Search />
          <InputGroupInput type="search" aria-label="Search the log" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </InputGroup>
        <ToggleGroup type="multiple" aria-label="Levels" value={shown} onValueChange={setShown}>
          {Object.entries(names).map(([level, name]) => (
            <ToggleGroupItem key={level} value={level} className="h-8 gap-2 px-2.5 text-[13px]">
              <span aria-hidden className={cn("size-2 rounded-full bg-current", levels[level as LogLine["level"]])} /> {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="relative">
        <div
          ref={box}
          role="log"
          tabIndex={0}
          aria-label={label}
          aria-live={follow ? "polite" : "off"}
          onScroll={(e) => setFollow(e.currentTarget.scrollHeight - e.currentTarget.scrollTop - e.currentTarget.clientHeight < 8)}
          className="overflow-auto overscroll-contain rounded-xl bg-well p-3.5 font-mono text-[13px] leading-6 carved focus-visible:outline-2 focus-visible:outline-ring"
          style={{ height }}
        >
          {found.map((line, i) => (
            <p key={i} className="flex gap-x-3 max-sm:mb-1.5 max-sm:flex-wrap">
              <span className="shrink-0 text-muted-foreground tabular-nums">{line.time}</span>
              <span className={cn("w-16 shrink-0", levels[line.level])}>{line.level}</span>
              <span className="min-w-0 break-words max-sm:basis-full">{line.text}</span>
            </p>
          ))}
          {!found.length && <p className="font-sans text-muted-foreground">Nothing found</p>}
        </div>
        {!follow && (
          <Button size="sm" onClick={() => setFollow(true)} className="absolute bottom-3 left-1/2 -translate-x-1/2 animate-fade-in">
            <ArrowDown /> Newest
          </Button>
        )}
      </div>
    </div>
  )
}
