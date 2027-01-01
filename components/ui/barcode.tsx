import * as React from "react"

import { cn } from "@/lib/utils"

// Code 128, widths of three bars and three gaps for each of the 106 signs, then the stop sign.
const widths =
  "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(" ")
const START = { text: 104, digits: 105 }
const STOP = 106

/** An even run of digits goes in as pairs, which makes the code half as wide. */
function encode(value: string) {
  const pairs = /^(\d\d)+$/.test(value)
  const signs = pairs ? value.match(/../g)!.map(Number) : [...value].map((c) => c.charCodeAt(0) - 32)
  if (!value || signs.some((n) => n < 0 || n > 94 + (pairs ? 5 : 0))) return
  const start = pairs ? START.digits : START.text
  const check = signs.reduce((sum, n, i) => sum + n * (i + 1), start) % 103
  return [start, ...signs, check, STOP].map((n) => widths[n]).join("")
}

export function Barcode({
  value,
  height = 72,
  showValue = true,
  className,
  ...props
}: React.ComponentProps<"div"> & { value: string; height?: number; showValue?: boolean }) {
  const code = encode(value)
  let x = 10 // the empty space a scanner needs on both sides
  let bars = ""
  for (const [i, n] of [...(code ?? "")].entries()) {
    if (i % 2 === 0) bars += `M${x},0h${n}v1h-${n}z`
    x += Number(n)
  }
  return (
    // White in dark mode too, because many scanners cannot read light bars on a dark ground.
    <div data-slot="barcode" className={cn("grid w-fit max-w-full justify-items-center gap-1.5 rounded-xl bg-white px-2 pt-4 pb-3 text-black raised-4", className)} {...props}>
      {code ? (
        <svg role="img" aria-label={`Barcode ${value}`} viewBox={`0 0 ${x + 10} 1`} preserveAspectRatio="none" shapeRendering="crispEdges" width={(x + 10) * 2} height={height} className="max-w-full">
          <path d={bars} fill="#000" />
        </svg>
      ) : (
        <p className="px-4 text-sm">This text cannot be a barcode.</p>
      )}
      {showValue && <span aria-hidden className="font-mono text-sm tracking-widest">{value}</span>}
    </div>
  )
}
