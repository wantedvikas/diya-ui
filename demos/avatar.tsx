import { Avatar, AvatarGroup } from "@/components/ui/avatar"

export default function Demo() {
  return (
    <div className="grid justify-items-center gap-8">
      <div className="flex items-center gap-5">
        <Avatar name="Asha Rao" size="sm" />
        <Avatar name="Kabir Sen" status="online" />
        <Avatar name="Hills" src="/images/hills.svg" size="lg" status="away" />
      </div>
      <AvatarGroup max={4} aria-label="Project members">
        <Avatar name="Asha Rao" />
        <Avatar name="Kabir Sen" />
        <Avatar name="Meera Iyer" />
        <Avatar name="Dev Patel" />
        <Avatar name="Zoya Khan" />
        <Avatar name="Ravi Das" />
      </AvatarGroup>
    </div>
  )
}
