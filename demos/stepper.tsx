"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/ui/stepper"

const steps = [
  { title: "Address", description: "Where to send it" },
  { title: "Delivery", description: "Pick a day" },
  { title: "Payment", description: "UPI or card" },
  { title: "Done", description: "Order placed" },
]

export default function Demo() {
  const [current, setCurrent] = useState(1)
  return (
    <div className="grid w-full max-w-xl gap-8">
      <Stepper steps={steps} current={current} />
      <div className="flex justify-center gap-4">
        <Button disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button variant="primary" disabled={current === steps.length} onClick={() => setCurrent(current + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}
