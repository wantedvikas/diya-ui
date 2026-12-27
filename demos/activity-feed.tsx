import { GitCommitHorizontal, MessageSquare, PackageCheck } from "lucide-react"

import { ActivityFeed, ActivityItem } from "@/components/ui/activity-feed"

export default function Demo() {
  return (
    <ActivityFeed className="w-full max-w-md">
      <ActivityItem icon={<PackageCheck />} time="2 min ago" title={<><b>Asha</b> marked order 1042 as packed</>} />
      <ActivityItem icon={<MessageSquare />} time="1 h ago" title={<><b>Kabir</b> left a note</>}>
        <p className="rounded-lg px-3.5 py-2.5 text-muted-foreground bg-well carved">Customer asked for gift wrap. Please add a card too.</p>
      </ActivityItem>
      <ActivityItem icon={<GitCommitHorizontal />} time="Yesterday" title={<><b>Meera</b> changed the delivery date</>} />
    </ActivityFeed>
  )
}
