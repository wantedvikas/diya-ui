import { Check, Flame, Mail, Trash2, TriangleAlert } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <FeaturedIcon size="lg" variant="primary">
        <Flame />
      </FeaturedIcon>
      <FeaturedIcon>
        <Mail />
      </FeaturedIcon>
      <FeaturedIcon variant="success" shape="circle">
        <Check />
      </FeaturedIcon>
      <FeaturedIcon variant="warning" shape="circle">
        <TriangleAlert />
      </FeaturedIcon>
      <FeaturedIcon variant="destructive" size="sm">
        <Trash2 />
      </FeaturedIcon>
    </div>
  )
}
