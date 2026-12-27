import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/field"

const items = [
  { id: "terms", label: "Accept terms and conditions", checked: true },
  { id: "news", label: "Send me product news", checked: false },
  { id: "all", label: "Select all files", checked: "indeterminate" as const },
]

export default function Demo() {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-3">
          <Checkbox id={item.id} defaultChecked={item.checked} />
          <Label htmlFor={item.id}>{item.label}</Label>
        </div>
      ))}
      <div className="flex items-center gap-3">
        <Checkbox id="off" disabled />
        <Label htmlFor="off">Disabled</Label>
      </div>
    </div>
  )
}
