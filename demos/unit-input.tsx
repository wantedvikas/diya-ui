import { Field } from "@/components/ui/field"
import { UnitInput } from "@/components/ui/unit-input"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Field label="Weight" hint="Switch the unit and the number follows.">
        <UnitInput defaultValue={12.5} units={[{ name: "kg", size: 1 }, { name: "lb", size: 0.45359237 }]} />
      </Field>
      <Field label="Height">
        <UnitInput defaultValue={172} units={[{ name: "cm", size: 1 }, { name: "in", size: 2.54 }]} />
      </Field>
    </div>
  )
}
