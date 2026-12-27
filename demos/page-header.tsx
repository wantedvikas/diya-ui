import { Download, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"

export default function Demo() {
  return (
    <PageHeader title="Orders" description="Everything sold online and in the shop." className="max-w-2xl">
      <Button>
        <Download /> Export
      </Button>
      <Button variant="primary">
        <Plus /> New order
      </Button>
    </PageHeader>
  )
}
