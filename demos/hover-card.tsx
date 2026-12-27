import { Avatar } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function Demo() {
  return (
    <p className="text-sm">
      Packed by{" "}
      <HoverCard>
        <HoverCardTrigger href="#asha">Asha Rao</HoverCardTrigger>
        <HoverCardContent className="flex gap-3.5">
          <Avatar name="Asha Rao" />
          <div className="grid gap-1">
            <p className="font-medium">Asha Rao</p>
            <p className="text-muted-foreground">Runs the packing table. In the shop from 10 to 6.</p>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      this morning.
    </p>
  )
}
