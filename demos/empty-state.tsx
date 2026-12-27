import { Inbox, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

export default function Demo() {
  return (
    <EmptyState icon={<Inbox />} title="No orders yet" description="They show up here as soon as someone buys. You can also add one yourself.">
      <Button variant="primary">
        <Plus /> Add order
      </Button>
      <Button>Read the guide</Button>
    </EmptyState>
  )
}
