import { Slider } from "@/components/ui/slider"

export default function Demo() {
  return (
    <div className="flex gap-8">
      {[70, 45, 85, 30].map((value, i) => (
        <Slider key={i} orientation="vertical" defaultValue={[value]} aria-label={`Band ${i + 1}`} />
      ))}
    </div>
  )
}
