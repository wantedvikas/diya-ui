import { Equalizer } from "@/components/ui/equalizer"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 raised-4">
      <Equalizer defaultValue={[8, 6, 2, 0, 0, 1]} />
    </div>
  )
}
