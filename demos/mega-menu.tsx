import { BookOpen, Flame, Gift, Lamp, Phone, Truck } from "lucide-react"

import { MegaMenu, MegaMenuItem, MegaMenuLink } from "@/components/ui/mega-menu"

export default function Demo() {
  return (
    <div className="min-h-72 w-full max-w-xl">
      <MegaMenu aria-label="Shop">
        <MegaMenuItem label="Shop">
          <MegaMenuLink href="#" icon={<Lamp />} title="Brass lamps" text="Made in Moradabad" />
          <MegaMenuLink href="#" icon={<Flame />} title="Clay diyas" text="Sets of 6, 12 and 24" />
          <MegaMenuLink href="#" icon={<Gift />} title="Gift boxes" text="Packed by hand" />
          <MegaMenuLink href="#" icon={<BookOpen />} title="Lamp care" text="How to keep them bright" />
        </MegaMenuItem>
        <MegaMenuItem label="Help">
          <MegaMenuLink href="#" icon={<Truck />} title="Delivery" text="Where your order is" />
          <MegaMenuLink href="#" icon={<Phone />} title="Call us" text="Every day, 10 to 6" />
        </MegaMenuItem>
        <MegaMenuItem label="Prices" href="#" />
      </MegaMenu>
    </div>
  )
}
