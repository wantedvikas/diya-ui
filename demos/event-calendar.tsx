import { EventCalendar } from "@/components/ui/event-calendar"

export default function Demo() {
  return (
    <EventCalendar
      month="2027-01"
      className="max-w-2xl"
      events={[
        { date: "2027-01-05", title: "Stock count", time: "10:00", color: 2 },
        { date: "2027-01-13", title: "Dentist", time: "17:30", color: 3 },
        { date: "2027-01-14", title: "Makar Sankranti", color: 1 },
        { date: "2027-01-14", title: "Kite stall", time: "09:00", color: 2 },
        { date: "2027-01-14", title: "Dinner", time: "20:00", color: 4 },
        { date: "2027-01-19", title: "Pune opens", time: "11:00", color: 1 },
        { date: "2027-01-26", title: "Shop closed", color: 3 },
      ]}
    />
  )
}
