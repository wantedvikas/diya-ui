"use client"

import * as React from "react"

/** Fixed order. Checked for colour blindness in light and dark, so keep to four series. */
export const chartColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"]
export type ChartRow = Record<string, string | number>
export type ChartSeries = { key: string; label: string }

export const plain = (n: number) => n.toLocaleString("en-US")

/** Round numbers that cover the data. They include zero, unless zero is false. */
export function ticks(values: number[], count = 4, zero = true) {
  const low = Math.min(...(zero ? [0] : []), ...values)
  const high = Math.max(...(zero ? [0] : []), ...values)
  const rough = (high - low || 1) / count
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].find((n) => n * power >= rough)! * power
  const first = Math.floor(low / step)
  const last = Math.max(Math.ceil(high / step), first + 1)
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toFixed(10)))
}

/** Real width in px, so text in the SVG keeps its size. */
export function useWidth(initial = 560) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(initial)
  React.useEffect(() => {
    if (!ref.current) return
    const watch = new ResizeObserver(([entry]) => setWidth(Math.max(160, entry.contentRect.width)))
    watch.observe(ref.current)
    return () => watch.disconnect()
  }, [])
  return [ref, width] as const
}

export function ChartLegend({ items }: { items: { label: string; value?: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground">
      {items.map(({ label, value }, i) => (
        <li key={label} className="flex items-center gap-2">
          <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: chartColors[i] }} />
          {label}
          {value && <span className="font-medium text-foreground tabular-nums">{value}</span>}
        </li>
      ))}
    </ul>
  )
}

export function ChartTooltip({
  x,
  y = 0,
  width,
  title,
  rows,
}: {
  x: number
  y?: number
  width: number
  title: string
  rows: { label: string; value: string; color: string }[]
}) {
  const flip = x > width / 2
  return (
    <div
      className="pointer-events-none absolute z-10 min-w-32 rounded-lg bg-popover px-3.5 py-2.5 text-[13px] text-popover-foreground transition-[left,top] duration-100 floating"
      style={{ left: x, top: y, transform: `translateX(${flip ? "calc(-100% - 14px)" : "14px"})` }}
    >
      <p className="mb-1 font-medium">{title}</p>
      {rows.map((row) => (
        <p key={row.label} className="flex items-center gap-2 text-muted-foreground">
          <span className="size-2 rounded-[2px]" style={{ backgroundColor: row.color }} />
          {row.label}
          <span className="ml-auto pl-4 font-medium text-foreground tabular-nums">{row.value}</span>
        </p>
      ))}
    </div>
  )
}

/** The same numbers as a table, for screen readers. */
export function ChartTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <thead>
        <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>{row.map((cell, n) => <td key={n}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

/** Grid lines, y labels and as many x labels as fit. */
export function ChartFrame({
  marks,
  labels,
  xAt,
  yAt,
  left,
  right,
  bottom,
  format,
}: {
  marks: number[]
  labels: string[]
  xAt: (i: number) => number
  yAt: (n: number) => number
  left: number
  right: number
  bottom: number
  format: (n: number) => string
}) {
  const longest = Math.max(...labels.map((l) => l.length)) * 7 + 14
  const every = Math.max(1, Math.ceil(longest / Math.max(1, Math.abs(xAt(1) - xAt(0)))))
  return (
    <g className="fill-muted-foreground text-xs tabular-nums" stroke="none">
      {marks.map((n) => (
        <g key={n}>
          <line x1={left} x2={right} y1={yAt(n)} y2={yAt(n)} stroke="var(--border)" />
          <text x={left - 10} y={yAt(n) + 4} textAnchor="end">{format(n)}</text>
        </g>
      ))}
      {labels.map((label, i) => i % every === 0 && (
        <text key={label + i} x={xAt(i)} y={bottom + 22} textAnchor="middle">{label}</text>
      ))}
    </g>
  )
}
