"use client"

import * as React from "react"
import { UnfoldVertical } from "lucide-react"

import { cn } from "@/lib/utils"

type Line = { type: "same" | "add" | "cut"; text: string; old?: number; now?: number }

/** The longest list of lines both texts share stays, the rest was cut or added. */
function compare(before: string, after: string): Line[] {
  const a = before.split("\n")
  const b = after.split("\n")
  // shortcut: time and memory grow with lines × lines, use a Myers diff for files over about 3,000 lines
  const same = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) same[i][j] = a[i] === b[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1])
  const out: Line[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) out.push({ type: "same", text: a[i], old: ++i, now: ++j })
    else if (j >= b.length || (i < a.length && same[i + 1][j] >= same[i][j + 1])) out.push({ type: "cut", text: a[i], old: ++i })
    else out.push({ type: "add", text: b[j], now: ++j })
  }
  return out
}

export function DiffViewer({
  before,
  after,
  title,
  context = 3,
  className,
  ...props
}: React.ComponentProps<"div"> & { before: string; after: string; title?: string; context?: number }) {
  const lines = React.useMemo(() => compare(before, after), [before, after])
  const [opened, setOpened] = React.useState<number[]>([])
  const near = (i: number) => lines.slice(Math.max(0, i - context), i + context + 1).some((l) => l.type !== "same")
  const added = lines.filter((l) => l.type === "add").length
  const cut = lines.filter((l) => l.type === "cut").length

  // Runs of lines that are far from every change are folded, unless they were opened.
  const rows: (Line | { fold: number; count: number })[] = []
  for (let i = 0; i < lines.length; i++) {
    if (near(i)) {
      rows.push(lines[i])
      continue
    }
    let end = i
    while (end < lines.length && !near(end)) end++
    if (opened.includes(i) || end - i < 2) rows.push(...lines.slice(i, end))
    else rows.push({ fold: i, count: end - i })
    i = end - 1
  }

  return (
    <div data-slot="diff-viewer" className={cn("grid w-full grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl bg-card raised-4", className)} {...props}>
      <div className="flex h-11 items-center gap-3 px-4 text-[13px]">
        <span className="min-w-0 flex-1 truncate font-medium">{title}</span>
        <span className="text-success tabular-nums">+{added}</span>
        <span className="text-destructive tabular-nums">−{cut}</span>
      </div>
      <div className="mx-1.5 relative mb-1.5 overflow-x-auto rounded-xl bg-well py-2 font-mono text-[13px] leading-6 carved">
        <table className="w-full border-collapse">
          <tbody>
            {rows.map((row, i) =>
              "fold" in row ? (
                <tr key={`fold-${row.fold}`}>
                  <td colSpan={4} className="p-0">
                    <button
                      type="button"
                      onClick={() => setOpened([...opened, row.fold])}
                      className="flex w-full cursor-pointer items-center gap-2 px-3 py-1 font-sans text-xs text-muted-foreground hover:bg-card hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <UnfoldVertical className="size-3.5" /> {row.count} lines did not change
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={i} className={cn(row.type === "add" && "bg-success/12", row.type === "cut" && "bg-destructive/12")}>
                  <td aria-hidden className="w-9 min-w-9 pr-2 text-right text-xs text-muted-foreground/80 select-none">{row.old}</td>
                  <td aria-hidden className="w-9 min-w-9 pr-2 text-right text-xs text-muted-foreground/80 select-none">{row.now}</td>
                  <td className={cn("w-5 text-center select-none", row.type === "add" ? "text-success" : "text-destructive")}>
                    {row.type !== "same" && <><span aria-hidden>{row.type === "add" ? "+" : "−"}</span><span className="sr-only">{row.type === "add" ? "Added" : "Cut"}</span></>}
                  </td>
                  <td className="pr-4 whitespace-pre">{row.text || " "}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
