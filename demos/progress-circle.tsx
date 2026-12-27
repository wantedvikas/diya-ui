import { ProgressCircle } from "@/components/ui/progress-circle"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <ProgressCircle value={28} size={72} />
      <ProgressCircle value={64} />
      <ProgressCircle value={92} size={132} aria-label="Profile complete" />
    </div>
  )
}
