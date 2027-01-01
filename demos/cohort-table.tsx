import { CohortTable } from "@/components/ui/cohort-table"

// Sample numbers.
export default function Demo() {
  return (
    <CohortTable
      className="max-w-xl"
      data={[
        { label: "Jul 2026", size: 412, values: [62, 48, 41, 37, 35, 33] },
        { label: "Aug 2026", size: 388, values: [58, 44, 39, 36, 34] },
        { label: "Sep 2026", size: 455, values: [64, 51, 45, 42] },
        { label: "Oct 2026", size: 610, values: [71, 57, 49] },
        { label: "Nov 2026", size: 734, values: [69, 55] },
        { label: "Dec 2026", size: 520, values: [66] },
      ]}
    />
  )
}
