import { RecurrencePicker } from "@/components/ui/recurrence-picker"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 raised-4">
      <RecurrencePicker defaultValue={{ every: 2, unit: "week", days: [0, 3] }} />
    </div>
  )
}
