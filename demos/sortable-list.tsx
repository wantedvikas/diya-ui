"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { SortableList } from "@/components/ui/sortable-list"

export default function Demo() {
  const [tasks, setTasks] = useState([
    { id: "menu", label: "Print the new menu", who: "Asha" },
    { id: "lights", label: "Put up the lights", who: "Kabir" },
    { id: "sweets", label: "Order the sweets", who: "Meera" },
    { id: "invite", label: "Send the invites", who: "Dev" },
  ])
  return (
    <SortableList items={tasks} onItemsChange={setTasks} className="max-w-sm">
      {(task) => (
        <span className="flex items-center justify-between gap-3">
          {task.label}
          <Badge>{task.who}</Badge>
        </span>
      )}
    </SortableList>
  )
}
