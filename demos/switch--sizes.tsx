import { Switch } from "@/components/ui/switch"

export default function Demo() {
  return (
    <div className="flex items-center gap-6">
      <Switch size="sm" defaultChecked aria-label="Small" />
      <Switch defaultChecked aria-label="Default" />
      <Switch size="lg" defaultChecked aria-label="Large" />
    </div>
  )
}
