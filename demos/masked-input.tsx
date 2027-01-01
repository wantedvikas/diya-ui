import { Field } from "@/components/ui/field"
import { MaskedInput } from "@/components/ui/masked-input"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Field label="PAN" hint="Five letters, four digits, one letter.">
        <MaskedInput pattern="AAAAA9999A" />
      </Field>
      <Field label="Vehicle number">
        <MaskedInput pattern="AA 99 AA 9999" defaultValue="MH12DE1433" />
      </Field>
    </div>
  )
}
