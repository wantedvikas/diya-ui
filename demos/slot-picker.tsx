import { SlotPicker } from "@/components/ui/slot-picker"

const times = ["10:00", "10:30", "11:00", "12:30", "15:00", "16:30", "17:00", "18:30"]
const day = (date: string, taken: string[]) => ({ date, slots: times.map((time) => ({ time, taken: taken.includes(time) })) })

const days = [
  day("2027-01-11", ["10:00", "11:00", "17:00"]),
  day("2027-01-12", times),
  day("2027-01-13", ["10:30", "15:00"]),
  day("2027-01-14", ["12:30"]),
  day("2027-01-15", ["10:00", "10:30", "18:30"]),
]

export default function Demo() {
  return <SlotPicker days={days} defaultValue="2027-01-13T16:30" className="max-w-md" />
}
