import { FunnelChart } from "@/components/ui/funnel-chart"

// Sample numbers.
export default function Demo() {
  return (
    <FunnelChart
      aria-label="From visit to order"
      data={[{ label: "Visited", value: 4200 }, { label: "Looked", value: 2750 }, { label: "In cart", value: 980 }, { label: "Paid", value: 610 }]}
      className="max-w-xl"
    />
  )
}
