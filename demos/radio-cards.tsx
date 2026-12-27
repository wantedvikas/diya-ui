import { Building2, Rocket, User } from "lucide-react"

import { RadioCard, RadioCards } from "@/components/ui/radio-cards"

export default function Demo() {
  return (
    <RadioCards defaultValue="team" aria-label="Plan" className="w-full max-w-sm">
      <RadioCard value="solo" icon={<User />} title="Solo" description="One person, three projects." />
      <RadioCard value="team" icon={<Rocket />} title="Team" description="Up to ten people." />
      <RadioCard value="company" icon={<Building2 />} title="Company" description="No limits, single sign-on." />
    </RadioCards>
  )
}
