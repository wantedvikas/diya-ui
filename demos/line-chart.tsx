import { LineChart } from "@/components/ui/line-chart"

// Sample numbers.
const data = [
  { month: "Jan", online: 320, shop: 540 },
  { month: "Feb", online: 410, shop: 520 },
  { month: "Mar", online: 480, shop: 560 },
  { month: "Apr", online: 610, shop: 530 },
  { month: "May", online: 720, shop: 580 },
  { month: "Jun", online: 860, shop: 570 },
]

export default function Demo() {
  return (
    <LineChart
      aria-label="Orders per month"
      data={data}
      x="month"
      series={[
        { key: "online", label: "Online" },
        { key: "shop", label: "In the shop" },
      ]}
      className="max-w-xl"
    />
  )
}
