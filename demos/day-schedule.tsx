import { DaySchedule } from "@/components/ui/day-schedule"

export default function Demo() {
  return (
    <DaySchedule
      from={9}
      to={16}
      now="11:20"
      className="max-w-md pt-6"
      events={[
        { id: "1", title: "Stock count", start: "09:30", end: "11:00", detail: "Back room, with Arjun" },
        { id: "2", title: "Call the courier", start: "10:15", end: "11:00" },
        { id: "3", title: "New lamps arrive", start: "11:45", end: "13:15", detail: "Gate 2. Count before you sign." },
        { id: "4", title: "Photos", start: "12:00", end: "13:00" },
        { id: "5", title: "Meera", start: "12:30", end: "14:00", detail: "Delivery plan" },
        { id: "6", title: "Bills", start: "14:30", end: "15:00" },
      ]}
    />
  )
}
