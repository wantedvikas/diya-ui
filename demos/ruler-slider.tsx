import { RulerSlider } from "@/components/ui/ruler-slider"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 raised-4">
      <RulerSlider aria-label="Height" defaultValue={168} min={120} max={210} unit="cm" />
    </div>
  )
}
