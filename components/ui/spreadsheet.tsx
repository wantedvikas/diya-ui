"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const letter = (c: number): string => (c < 26 ? "" : letter(Math.floor(c / 26) - 1)) + String.fromCharCode(65 + (c % 26))
const column = (name: string) => [...name].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1
const plain = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 })

const functions: Record<string, (list: number[]) => number> = {
  SUM: (l) => l.reduce((a, b) => a + b, 0),
  AVERAGE: (l) => l.reduce((a, b) => a + b, 0) / l.length,
  MIN: (l) => Math.min(...l),
  MAX: (l) => Math.max(...l),
  COUNT: (l) => l.length,
}

/** The value of a cell. Formulas know + - * / ( ), cells such as B2, and the functions above over ranges such as B2:B5. */
export function evaluate(cells: string[][], row: number, col: number, seen: string[] = []): number | string {
  const text = cells[row]?.[col]?.trim() ?? ""
  if (!text.startsWith("=")) return text !== "" && Number.isFinite(Number(text)) ? Number(text) : text
  const here = `${row},${col}`
  if (seen.includes(here)) throw new Error("This cell needs itself")
  const tokens = text.slice(1).toUpperCase().match(/\d*\.?\d+|[A-Z]+\d+|[A-Z]+|[-+*/():,]|\S/g) ?? []
  let at = 0
  const eat = (t: string) => (tokens[at] === t ? Boolean(++at) : false)
  const need = (t: string) => {
    if (!eat(t)) throw new Error(`Missing ${t}`)
  }
  const place = (name: string) => {
    const [, c, r] = /^([A-Z]+)(\d+)$/.exec(name) ?? []
    if (!c || !cells[Number(r) - 1] || column(c) >= cells[0].length) throw new Error(`No cell ${name}`)
    return { r: Number(r) - 1, c: column(c) }
  }
  const cell = (r: number, c: number) => evaluate(cells, r, c, [...seen, here])
  const number = (v: number | string) => {
    if (v === "") return 0
    if (typeof v === "string") throw new Error("Text in a sum")
    return v
  }

  function list(): number[] {
    const out: number[] = []
    do {
      if (tokens[at + 1] === ":") {
        const a = place(tokens[at])
        const b = place(tokens[at + 2] ?? "")
        at += 3
        for (let r = Math.min(a.r, b.r); r <= Math.max(a.r, b.r); r++)
          for (let c = Math.min(a.c, b.c); c <= Math.max(a.c, b.c); c++) {
            const v = cell(r, c)
            if (typeof v === "number") out.push(v) // headings and empty cells in a range do not count
          }
      } else out.push(sum())
    } while (eat(","))
    return out
  }
  function single(): number {
    if (eat("-")) return -single()
    if (eat("(")) {
      const v = sum()
      need(")")
      return v
    }
    const t = tokens[at++] ?? ""
    if (/^[\d.]/.test(t)) return Number(t)
    if (Object.hasOwn(functions, t)) {
      need("(")
      const v = functions[t](list())
      need(")")
      return v
    }
    const { r, c } = place(t)
    return number(cell(r, c))
  }
  function product(): number {
    let v = single()
    while (tokens[at] === "*" || tokens[at] === "/") v = tokens[at++] === "*" ? v * single() : v / single()
    return v
  }
  function sum(): number {
    let v = product()
    while (tokens[at] === "+" || tokens[at] === "-") v = tokens[at++] === "+" ? v + product() : v - product()
    return v
  }

  const result = sum()
  if (at < tokens.length) throw new Error(`Did not expect ${tokens[at]}`)
  if (!Number.isFinite(result)) throw new Error("Divided by zero")
  return result
}

export function Spreadsheet({
  value,
  defaultValue = [[""]],
  onValueChange,
  format = plain,
  "aria-label": label = "Spreadsheet",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string[][]
  defaultValue?: string[][]
  onValueChange?: (value: string[][]) => void
  format?: (value: number) => string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [at, setAt] = React.useState({ r: 0, c: 0 })
  const [draft, setDraft] = React.useState<string>()
  const grid = React.useRef<HTMLTableElement>(null)
  const cells = value ?? inner

  function write(r: number, c: number, block: string[][]) {
    const next = cells.map((row, y) => row.map((old, x) => block[y - r]?.[x - c] ?? old))
    setInner(next)
    onValueChange?.(next)
  }
  function go(r: number, c: number) {
    const to = { r: Math.min(cells.length - 1, Math.max(0, r)), c: Math.min(cells[0].length - 1, Math.max(0, c)) }
    setAt(to)
    setDraft(undefined)
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-cell="${to.r}-${to.c}"]`)?.focus())
  }
  function save() {
    if (draft !== undefined && draft !== cells[at.r][at.c]) write(at.r, at.c, [[draft]])
  }
  function show(r: number, c: number): { text: string; kind: "text" | "number" | "error" } {
    try {
      const v = evaluate(cells, r, c)
      if (typeof v === "string") return { text: v, kind: "text" }
      return { text: cells[r][c].trim().startsWith("=") ? format(v) : cells[r][c], kind: "number" }
    } catch (problem) {
      return { text: (problem as Error).message, kind: "error" }
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    const { r, c } = at
    if (draft !== undefined) {
      if (e.nativeEvent.isComposing) return
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault()
        save()
        if (e.key === "Enter") go(r + 1, c)
        else go(r, c + (e.shiftKey ? -1 : 1))
      } else if (e.key === "Escape") go(r, c)
      return
    }
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]
    if (step) go(r + step[0], c + step[1])
    else if (e.key === "Enter" || e.key === "F2") setDraft(cells[r][c])
    else if (e.key === "Delete" || e.key === "Backspace") write(r, c, [[""]])
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) setDraft(e.key)
    else return
    e.preventDefault()
  }

  return (
    <div data-slot="spreadsheet" className={cn("grid w-full grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl bg-card raised-4", className)} {...props}>
      <div className="flex h-11 items-center gap-3 border-b px-4 text-sm">
        <span className="w-8 font-medium text-muted-foreground">{letter(at.c)}{at.r + 1}</span>
        <span className="truncate font-mono text-[13px]">{draft ?? cells[at.r]?.[at.c]}</span>
      </div>
      <div className="overflow-x-auto">
        <table ref={grid} role="grid" aria-label={label} className="w-full border-collapse text-sm tabular-nums">
          <thead>
            <tr>
              <td className="w-10 min-w-10 bg-panel" />
              {cells[0].map((_, c) => <th key={c} scope="col" className={cn("h-8 min-w-24 border-l bg-panel text-xs font-medium text-muted-foreground", c === at.c && "text-foreground")}>{letter(c)}</th>)}
            </tr>
          </thead>
          <tbody>
            {cells.map((row, r) => (
              <tr key={r} className="border-t">
                <th scope="row" className={cn("bg-panel text-xs font-medium text-muted-foreground", r === at.r && "text-foreground")}>{r + 1}</th>
                {row.map((_, c) => {
                  const here = r === at.r && c === at.c
                  const { text, kind } = show(r, c)
                  return (
                    <td
                      key={c}
                      role="gridcell"
                      data-cell={`${r}-${c}`}
                      tabIndex={here && draft === undefined ? 0 : -1}
                      onFocus={() => setAt({ r, c })}
                      onDoubleClick={() => setDraft(cells[r][c])}
                      onKeyDown={onKeyDown}
                      onCopy={(e) => {
                        if (draft !== undefined) return
                        e.preventDefault()
                        e.clipboardData.setData("text/plain", text)
                      }}
                      onPaste={(e) => {
                        if (draft !== undefined) return
                        e.preventDefault()
                        // Excel and Google Sheets put tabs between cells and a new line after each row.
                        write(r, c, e.clipboardData.getData("text").replace(/\r?\n$/, "").split(/\r?\n/).map((line) => line.split("\t")))
                      }}
                      className={cn(
                        "relative h-9 max-w-40 cursor-cell truncate border-l px-3 outline-none",
                        kind === "number" && "text-right",
                        kind === "error" && "text-[13px] text-destructive",
                        here && "z-1 outline-2 -outline-offset-1 outline-lit"
                      )}
                    >
                      {text}
                      {here && draft !== undefined && (
                        <input
                          autoFocus
                          aria-label={`${letter(c)}${r + 1}`}
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          onBlur={() => {
                            save()
                            setDraft(undefined)
                          }}
                          className="absolute inset-0 w-full bg-popover px-3 text-base outline-none md:text-sm"
                        />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
