"use client"

import { useState } from "react"
import { Archive, Trash2 } from "lucide-react"

import { BulkActions } from "@/components/ui/bulk-actions"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

const orders = ["Brass lamp, 2 pieces", "Cotton wicks, 1 box", "Clay diya, 12 pieces", "Lamp oil, 500 ml"]

export default function Demo() {
  const [picked, setPicked] = useState([orders[0], orders[2]])
  const toggle = (name: string) => setPicked(picked.includes(name) ? picked.filter((p) => p !== name) : [...picked, name])
  return (
    <div className="grid min-h-72 w-full max-w-md content-start gap-5">
      <ul className="grid rounded-2xl bg-card px-5 raised-4">
        {orders.map((name) => (
          <li key={name} className="border-t first:border-0">
            <label className="flex cursor-pointer items-center gap-3.5 py-3 text-sm">
              <Checkbox checked={picked.includes(name)} onCheckedChange={() => toggle(name)} /> {name}
            </label>
          </li>
        ))}
      </ul>
      <BulkActions count={picked.length} onClear={() => setPicked([])}>
        <Button size="sm"><Archive /> Archive</Button>
        <Button size="sm" variant="destructive"><Trash2 /> Delete</Button>
      </BulkActions>
    </div>
  )
}
