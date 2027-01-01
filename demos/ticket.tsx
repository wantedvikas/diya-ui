"use client"

import { useState } from "react"

import { Barcode } from "@/components/ui/barcode"
import { Button } from "@/components/ui/button"
import { Ticket } from "@/components/ui/ticket"

export default function Demo() {
  const [torn, setTorn] = useState(false)
  return (
    <div className="grid w-full max-w-80 justify-items-center gap-9">
      <Ticket
        title="Evening of lamps"
        torn={torn}
        details={[
          { label: "Date", value: "Sat, 16 Jan" },
          { label: "Doors", value: "18:30" },
          { label: "Gate", value: "2" },
          { label: "Seat", value: "F 14" },
        ]}
        stub={<Barcode value="DIYA-F14" className="w-full" />}
      >
        <p className="text-muted-foreground">Lake Garden, Pune</p>
      </Ticket>
      <Button onClick={() => setTorn(!torn)}>{torn ? "Put back" : "Tear off"}</Button>
    </div>
  )
}
