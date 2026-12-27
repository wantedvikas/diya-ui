import { CalendarCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InlineCTA } from "@/components/ui/inline-cta"

export default function Demo() {
  return (
    <InlineCTA icon={<CalendarCheck />} title="Book a table for tonight" description="Free cancellation until 6 pm." className="max-w-2xl">
      <Button>See menu</Button>
      <Button variant="primary">Book</Button>
    </InlineCTA>
  )
}
