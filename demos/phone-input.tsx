import { Field } from "@/components/ui/field"
import { PhoneInput } from "@/components/ui/phone-input"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field label="Mobile number" hint="Paste a number with + and the country changes too.">
        <PhoneInput name="phone" />
      </Field>
      <Field label="Office">
        <PhoneInput defaultValue="+12015550123" defaultCountry="US" />
      </Field>
    </div>
  )
}
