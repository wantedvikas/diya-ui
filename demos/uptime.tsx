import { Uptime } from "@/components/ui/uptime"

// Sample data.
const day = (i: number) => new Date(Date.UTC(2026, 9, 3 + i)).toISOString().slice(0, 10)
const web = Array.from({ length: 90 }, (_, i) => ({ date: day(i), state: i === 61 ? "down" as const : i === 62 || i === 30 ? "slow" as const : "up" as const, note: i === 61 ? "Down for 42 min" : undefined }))
const pay = Array.from({ length: 90 }, (_, i) => ({ date: day(i), state: i > 87 || i === 54 ? "slow" as const : "up" as const, note: i > 87 ? "Payments take longer" : undefined }))

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-8 rounded-2xl bg-card p-6 raised-4">
      <Uptime label="Shop website" days={web} />
      <Uptime label="Payments" days={pay} />
    </div>
  )
}
