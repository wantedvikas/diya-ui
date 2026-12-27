import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Field label="Work email" hint="We only use it for receipts.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field label="Username" error="That name is taken.">
        <Input defaultValue="diya" />
      </Field>
    </div>
  )
}
