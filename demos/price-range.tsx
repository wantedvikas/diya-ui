"use client"

import { PriceRange } from "@/components/ui/price-range"

// Sample numbers.
const counts = [2, 5, 9, 14, 22, 31, 38, 42, 36, 30, 27, 19, 16, 12, 9, 8, 5, 4, 2, 1]

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 raised-4">
      <PriceRange counts={counts} min={0} max={5000} step={50} defaultValue={[900, 3000]} format={(n) => `₹${n.toLocaleString("en-IN")}`} />
    </div>
  )
}
