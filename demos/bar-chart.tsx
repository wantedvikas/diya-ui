import { BarChart } from "@/components/ui/bar-chart"

// Sample numbers.
const data = [
  { day: "Mon", dinein: 42, delivery: 28 },
  { day: "Tue", dinein: 38, delivery: 34 },
  { day: "Wed", dinein: 51, delivery: 30 },
  { day: "Thu", dinein: 47, delivery: 41 },
  { day: "Fri", dinein: 68, delivery: 57 },
  { day: "Sat", dinein: 84, delivery: 63 },
]

export default function Demo() {
  return (
    <BarChart
      aria-label="Orders per day"
      data={data}
      x="day"
      series={[
        { key: "dinein", label: "Dine in" },
        { key: "delivery", label: "Delivery" },
      ]}
      className="max-w-xl"
    />
  )
}
