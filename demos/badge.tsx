import { Badge } from "@/components/ui/badge"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge>Default</Badge>
      <Badge variant="primary">New</Badge>
      <Badge variant="success" dot>
        Paid
      </Badge>
      <Badge variant="warning" dot>
        Pending
      </Badge>
      <Badge variant="destructive" dot>
        Failed
      </Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  )
}
