"use client" // format is a function, and only client components can take one

import { Treemap } from "@/components/ui/treemap"

// Sample numbers.
export default function Demo() {
  return (
    <Treemap
      aria-label="Sales by product"
      format={(n) => `₹${n}k`}
      data={[
        { label: "Brass lamps", value: 84 },
        { label: "Clay diyas", value: 52 },
        { label: "Lamp oil", value: 31 },
        { label: "Candles", value: 24 },
        { label: "Gift boxes", value: 18 },
        { label: "Incense", value: 11 },
        { label: "Wicks", value: 6 },
      ]}
      className="max-w-xl"
    />
  )
}
