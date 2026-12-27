import { NumberInput } from "@/components/ui/number-input"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <NumberInput defaultValue={2} min={0} max={10} aria-label="Guests" />
      <NumberInput defaultValue={0.5} min={0} max={5} step={0.1} aria-label="Weight in kilos" />
      <NumberInput defaultValue={4} disabled aria-label="Disabled example" />
    </div>
  )
}
