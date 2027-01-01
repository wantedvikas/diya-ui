"use client" // format is a function, and only client components can take one

import { CandlestickChart } from "@/components/ui/candlestick-chart"

// Sample prices, made with a formula. Not a real market.
const price = (i: number) => 420 + i * 1.6 + 16 * Math.sin(i / 3.1) + 8 * Math.sin(i * 1.7)
const data = Array.from({ length: 30 }, (_, i) => {
  const open = price(i)
  const close = price(i + 1)
  return { label: `${i + 1} Dec`, open, close, high: Math.max(open, close) + 3 + ((i * 7) % 5), low: Math.min(open, close) - 3 - ((i * 5) % 6) }
})

export default function Demo() {
  return <CandlestickChart aria-label="Sample price of copper wire" data={data} format={(n) => `₹${Math.round(n)}`} className="max-w-xl" />
}
