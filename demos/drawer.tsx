import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Label } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

const settings = ["Order updates", "Weekly report", "Tips and news"]

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {(["right", "left", "bottom"] as const).map((side) => (
        <Drawer key={side}>
          <DrawerTrigger asChild>
            <Button className="capitalize">{side}</Button>
          </DrawerTrigger>
          <DrawerContent side={side}>
            <DrawerHeader>
              <DrawerTitle>Notifications</DrawerTitle>
              <DrawerDescription>Choose what we send you.</DrawerDescription>
            </DrawerHeader>
            <div className="grid gap-5">
              {settings.map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <Label htmlFor={`${side}-${i}`}>{name}</Label>
                  <Switch id={`${side}-${i}`} defaultChecked={i === 0} />
                </div>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="primary">Done</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  )
}
