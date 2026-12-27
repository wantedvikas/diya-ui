import { RadarChart } from "@/components/ui/radar-chart"

// Sample scores.
export default function Demo() {
  return (
    <RadarChart
      aria-label="Player skills"
      axes={["Pace", "Batting", "Bowling", "Fielding", "Fitness", "Calm"]}
      series={[
        { label: "Asha", values: [82, 90, 45, 70, 78, 88] },
        { label: "Kabir", values: [70, 55, 92, 84, 80, 60] },
      ]}
    />
  )
}
