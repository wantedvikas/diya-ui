import { Heatmap } from "@/components/ui/heatmap"

// Sample data: one number a day for the second half of 2026.
const data = Array.from({ length: 179 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 6, 1 + i)).toISOString().slice(0, 10),
  value: Math.max(0, Math.round(5 + 6 * Math.sin(i / 17) + 5 * Math.sin(i * 2.4) + (i % 7 > 4 ? 4 : -2))),
}))

export default function Demo() {
  return <Heatmap data={data} label="Orders" className="max-w-lg" />
}
