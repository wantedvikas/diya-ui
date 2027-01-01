"use client" // formatY is a function, and only client components can take one

import { ScatterChart } from "@/components/ui/scatter-chart"

// Sample numbers: how warm it was and how many cups were sold.
const day = (from: number, slope: number) => Array.from({ length: 14 }, (_, i) => {
  const x = 17 + ((i * 7.3) % 18)
  return { x: Math.round(x), y: Math.round(from + slope * x + 14 * Math.sin(i * 2.9)) }
})

export default function Demo() {
  return (
    <ScatterChart
      xLabel="Temperature"
      yLabel="Cups sold"
      formatX={(n) => `${n}°`}
      series={[{ label: "Hot chai", points: day(190, -4) }, { label: "Iced tea", points: day(-60, 5) }]}
      className="max-w-xl"
    />
  )
}
