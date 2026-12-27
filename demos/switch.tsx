import { Label } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function Demo() {
  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3.5">
        <Switch id="s-off" />
        <Label htmlFor="s-off">Off</Label>
      </div>
      <div className="flex items-center gap-3.5">
        <Switch id="s-on" defaultChecked />
        <Label htmlFor="s-on">On</Label>
      </div>
      <div className="flex items-center gap-3.5">
        <Switch id="s-dis" disabled defaultChecked />
        <Label htmlFor="s-dis">Disabled</Label>
      </div>
    </div>
  )
}
