import { LineChart } from "@/components/ui/line-chart"

// Sample numbers.
const data = [12, 18, 15, 24, 31, 28, 40].map((visits, i) => ({ day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], visits: visits * 100 }))

export default function Demo() {
  return <LineChart area aria-label="Visits this week" data={data} x="day" series={[{ key: "visits", label: "Visits" }]} className="max-w-xl" />
}
