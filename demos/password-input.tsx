import { Field } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <Field label="New password">
        <PasswordInput showRules defaultValue="Masala chai" />
      </Field>
    </div>
  )
}
