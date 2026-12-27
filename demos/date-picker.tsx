import { DatePicker } from "@/components/ui/date-picker"

export default function Demo() {
  return (
    <div className="grid w-full max-w-64 gap-5">
      <DatePicker defaultValue={new Date(2027, 0, 14)} />
      <DatePicker mode="range" placeholder="Pick your dates" />
    </div>
  )
}
