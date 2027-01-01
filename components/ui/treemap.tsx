"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartTable, plain, useWidth } from "@/components/ui/chart-parts"

type Item = { label: string; value: number }
type Tile = Item & { x: number; y: number; w: number; h: number }

/** Fills the area row by row, and starts a new row when one more tile would make the row thinner. */
function squarify(items: Item[], width: number, height: number): Tile[] {
  const left = items.filter((d) => d.value > 0).sort((a, b) => b.value - a.value)
  const scale = (width * height) / left.reduce((sum, d) => sum + d.value, 0)
  const out: Tile[] = []
  let [x, y, w, h] = [0, 0, width, height]
  while (left.length) {
    const side = Math.min(w, h)
    const worst = (row: Item[]) => {
      const thick = (row.reduce((sum, d) => sum + d.value, 0) * scale) / side
      return Math.max(...row.map((d) => Math.max(thick ** 2 / (d.value * scale), (d.value * scale) / thick ** 2)))
    }
    let n = 1
    while (n < left.length && worst(left.slice(0, n + 1)) <= worst(left.slice(0, n))) n++
    const row = left.splice(0, n)
    const thick = (row.reduce((sum, d) => sum + d.value, 0) * scale) / side
    let along = 0
    for (const d of row) {
      const long = (d.value * scale) / thick
      out.push(w >= h ? { ...d, x, y: y + along, w: thick, h: long } : { ...d, x: x + along, y, w: long, h: thick })
      along += long
    }
    if (w >= h) [x, w] = [x + thick, w - thick]
    else [y, h] = [y + thick, h - thick]
  }
  return out
}

export function Treemap({
  data,
  format = plain,
  height = 280,
  className,
  "aria-label": label = "Treemap",
  ...props
}: React.ComponentProps<"div"> & { data: Item[]; format?: (value: number) => string; height?: number }) {
  const [box, width] = useWidth()
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const share = (n: number) => `${Math.round((n / total) * 100)}%`
  return (
    <div data-slot="treemap" className={cn("w-full rounded-2xl bg-well p-2 carved", className)} {...props}>
      <div ref={box} className="relative" style={{ height }}>
        {squarify(data, width, height).map((tile, i) => {
          const room = tile.w > 76 && tile.h > 56
          return (
            <div
              key={tile.label}
              tabIndex={0}
              role="img"
              aria-label={`${tile.label}: ${format(tile.value)}, ${share(tile.value)}`}
              title={room ? undefined : `${tile.label}: ${format(tile.value)}`}
              className="group/tile absolute animate-fade-in p-1 outline-none"
              style={{ left: tile.x, top: tile.y, width: tile.w, height: tile.h, animationDelay: `${i * 40}ms` }}
            >
              <div className="flex size-full flex-col overflow-hidden rounded-lg bg-card p-3 text-[13px] transition-colors raised-2 group-hover/tile:bg-lit group-hover/tile:text-lit-foreground group-hover/tile:[--hi:rgba(255,255,255,0.35)] group-focus-visible/tile:bg-lit group-focus-visible/tile:text-lit-foreground group-focus-visible/tile:outline-2 group-focus-visible/tile:outline-ring">
                {tile.w > 44 && tile.h > 30 && <span className={cn("truncate font-medium", !room && "-m-1.5 text-xs")}>{tile.label}</span>}
                {room && <span className={cn("mt-auto font-semibold tabular-nums", tile.w > 150 && tile.h > 110 && "text-2xl")}>{format(tile.value)}</span>}
              </div>
            </div>
          )
        })}
      </div>
      <ChartTable caption={label} head={["Part", "Value", "Share"]} rows={data.map((d) => [d.label, format(d.value), share(d.value)])} />
    </div>
  )
}
