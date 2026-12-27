import { BadgeGroup } from "@/components/ui/badge-group"

export default function Demo() {
  return (
    <div className="grid justify-items-center gap-5">
      <BadgeGroup label="New" href="#installation">
        Install every component at once
      </BadgeGroup>
      <BadgeGroup label="v2">Dark mode is ready</BadgeGroup>
    </div>
  )
}
