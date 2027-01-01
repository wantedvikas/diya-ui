import { ScoreScale } from "@/components/ui/score-scale"

export default function Demo() {
  return (
    <div className="grid w-full max-w-lg gap-5">
      <p className="font-medium">How likely are you to tell a friend about us?</p>
      <ScoreScale defaultValue={8} aria-label="How likely are you to tell a friend about us?" />
    </div>
  )
}
