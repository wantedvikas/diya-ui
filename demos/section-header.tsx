import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"

export default function Demo() {
  return (
    <SectionHeader title="Team members" description="People who can see and edit orders." className="max-w-2xl">
      <Button size="sm">Invite</Button>
    </SectionHeader>
  )
}
