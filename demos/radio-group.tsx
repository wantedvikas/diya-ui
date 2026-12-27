import { Label } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Demo() {
  return (
    <RadioGroup defaultValue="weekly" aria-label="Email frequency">
      {["Daily", "Weekly", "Never"].map((label) => (
        <div key={label} className="flex items-center gap-3">
          <RadioGroupItem value={label.toLowerCase()} id={`r-${label}`} />
          <Label htmlFor={`r-${label}`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
