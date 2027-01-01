"use client" // format is a function, and only client components can take one

import { WaterfallChart } from "@/components/ui/waterfall-chart"

// Sample numbers, in thousands.
export default function Demo() {
  return (
    <WaterfallChart
      aria-label="From sales to profit"
      format={(n) => `${n < 0 ? "−" : ""}₹${Math.abs(n)}k`}
      data={[
        { label: "Shop", value: 240 },
        { label: "Online", value: 110 },
        { label: "Goods", value: -130 },
        { label: "Rent", value: -45 },
        { label: "Wages", value: -60 },
        { label: "Profit", total: true },
      ]}
      className="max-w-xl"
    />
  )
}
