import { Countdown } from "@/components/ui/countdown"

export default function Demo() {
  return (
    <div className="grid gap-6 text-center">
      <p className="text-sm font-medium">Until 2028 in India</p>
      <Countdown to="2028-01-01T00:00:00+05:30" />
    </div>
  )
}
