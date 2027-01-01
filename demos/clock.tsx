import { Clock } from "@/components/ui/clock"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-9">
      <Clock timeZone="Asia/Kolkata" label="Mumbai" size={176} />
      <Clock timeZone="Europe/London" label="London" size={112} seconds={false} />
      <Clock timeZone="America/New_York" label="New York" size={112} seconds={false} />
    </div>
  )
}
