"use client"

import { useState } from "react"

import { Kanban } from "@/components/ui/kanban"

const start = [
  { id: "todo", title: "To pack", cards: [{ id: "1042", title: "Order 1042", note: "2 brass lamps" }, { id: "1043", title: "Order 1043", note: "12 clay diyas" }] },
  { id: "doing", title: "Packing", cards: [{ id: "1039", title: "Order 1039", note: "Gift wrap" }] },
  { id: "done", title: "Sent", cards: [{ id: "1036", title: "Order 1036", note: "Courier at 4 pm" }, { id: "1037", title: "Order 1037", note: "Picked up" }] },
]

export default function Demo() {
  const [columns, setColumns] = useState(start)
  return (
    <Kanban aria-label="Orders" columns={columns} onColumnsChange={setColumns} className="max-w-2xl">
      {(card) => (
        <>
          <p className="font-medium">{card.title}</p>
          <p className="text-[13px] text-muted-foreground">{card.note}</p>
        </>
      )}
    </Kanban>
  )
}
