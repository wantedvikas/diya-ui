import { Input } from "@/components/ui/input"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Input type="email" placeholder="Email" aria-label="Email" />
      <Input defaultValue="Already filled in" aria-label="Name" />
      <Input defaultValue="Not valid" aria-invalid aria-label="Invalid example" />
      <Input placeholder="Disabled" disabled aria-label="Disabled example" />
    </div>
  )
}
