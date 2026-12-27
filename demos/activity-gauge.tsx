import { ActivityGauge } from "@/components/ui/activity-gauge"

export default function Demo() {
  return (
    <ActivityGauge
      rings={[
        { label: "Steps", value: 7400, max: 10000 },
        { label: "Water", value: 6, max: 8 },
        { label: "Sleep", value: 6.5, max: 8 },
      ]}
    >
      <span className="text-lg font-semibold">Today</span>
    </ActivityGauge>
  )
}
