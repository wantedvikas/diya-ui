"use client"

import { useState } from "react"

import { SeatPicker } from "@/components/ui/seat-picker"

const rows = [
  { name: "A", seats: "ooxx oooo" },
  { name: "B", seats: "oooo xxoo" },
  { name: "C", seats: "xooo ooox" },
  { name: "D", seats: "oxxo oooo" },
  { name: "E", seats: "oooo ooxx" },
]

export default function Demo() {
  const [seats, setSeats] = useState(["C3", "C4"])
  return (
    <div className="grid w-full max-w-sm gap-6">
      <SeatPicker rows={rows} value={seats} onValueChange={setSeats} max={6} />
      <p aria-live="polite" className="text-center text-sm font-medium">
        {seats.length ? `${[...seats].sort().join(", ")} · ₹${seats.length * 240}` : "Pick your seats"}
      </p>
    </div>
  )
}
