import { Gantt } from "@/components/ui/gantt"

export default function Demo() {
  return (
    <Gantt
      aria-label="Opening the Pune shop"
      today="2027-01-14"
      className="max-w-2xl"
      tasks={[
        { id: "1", label: "Paint", start: "2027-01-04", end: "2027-01-07", progress: 100 },
        { id: "2", label: "Shelves", start: "2027-01-07", end: "2027-01-12", progress: 100 },
        { id: "3", label: "Lights", start: "2027-01-11", end: "2027-01-15", progress: 60 },
        { id: "4", label: "Stock", start: "2027-01-14", end: "2027-01-18", progress: 10 },
        { id: "5", label: "Opening", start: "2027-01-19", end: "2027-01-19" },
      ]}
    />
  )
}
