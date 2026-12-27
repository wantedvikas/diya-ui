"use client" // format is a function, and only client components can take one

import { PieChart } from "@/components/ui/pie-chart"

// Sample numbers.
const data = [
  { label: "Rent", value: 18000 },
  { label: "Food", value: 9500 },
  { label: "Travel", value: 4200 },
  { label: "Other", value: 6300 },
]

export default function Demo() {
  return (
    <PieChart aria-label="Monthly spending" data={data} format={(n) => `₹${n.toLocaleString("en-IN")}`}>
      <span className="grid">
        <span className="text-lg leading-tight font-semibold">₹38,000</span>
        <span className="text-xs text-muted-foreground">this month</span>
      </span>
    </PieChart>
  )
}
