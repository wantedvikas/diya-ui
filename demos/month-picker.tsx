import { MonthPicker } from "@/components/ui/month-picker"

export default function Demo() {
  return (
    <div className="w-full max-w-80 rounded-2xl bg-card p-5 raised-4">
      <MonthPicker defaultValue="2026-10" min="2024-04" max="2027-03" />
    </div>
  )
}
