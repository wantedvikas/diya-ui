import { Field } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function Demo() {
  return (
    <Field label="Message" hint="The box grows as you type." className="w-full max-w-sm">
      <Textarea placeholder="Tell us what happened" />
    </Field>
  )
}
