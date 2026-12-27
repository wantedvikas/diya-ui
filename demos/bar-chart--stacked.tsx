import { BarChart } from "@/components/ui/bar-chart"

// Sample numbers.
const data = [
  { week: "Week 1", chai: 120, coffee: 80, snacks: 60 },
  { week: "Week 2", chai: 140, coffee: 75, snacks: 85 },
  { week: "Week 3", chai: 155, coffee: 90, snacks: 70 },
  { week: "Week 4", chai: 180, coffee: 110, snacks: 95 },
]

export default function Demo() {
  return (
    <BarChart
      stacked
      aria-label="Items sold per week"
      data={data}
      x="week"
      series={[
        { key: "chai", label: "Chai" },
        { key: "coffee", label: "Coffee" },
        { key: "snacks", label: "Snacks" },
      ]}
      className="max-w-xl"
    />
  )
}
