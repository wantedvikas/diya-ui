import { CurrencyInput } from "@/components/ui/currency-input"
import { Field } from "@/components/ui/field"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Field label="Monthly rent" hint="Grouped in lakhs while you type.">
        <CurrencyInput defaultValue={1250000} />
      </Field>
      <Field label="Budget">
        <CurrencyInput currency="EUR" locale="de-DE" defaultValue={48500.5} />
      </Field>
    </div>
  )
}
