import { ArrowRight, Download, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Button>Default</Button>
      <Button variant="primary">
        Primary <ArrowRight />
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon" variant="primary" aria-label="Download">
        <Download />
      </Button>
    </div>
  )
}
