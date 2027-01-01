"use client"

import { useState } from "react"
import { Camera, FileText, Image, Mic, Pencil, UserPlus } from "lucide-react"

import { RadialMenu } from "@/components/ui/radial-menu"

export default function Demo() {
  const [last, setLast] = useState("")
  const pick = (name: string) => () => setLast(name)
  return (
    <div className="grid justify-items-center gap-12">
      <RadialMenu
        label="Create"
        items={[
          { label: "Write", icon: <Pencil />, onPick: pick("Write") },
          { label: "Take a photo", icon: <Camera />, onPick: pick("Take a photo") },
          { label: "Record", icon: <Mic />, onPick: pick("Record") },
          { label: "Invoice", icon: <FileText />, onPick: pick("Invoice") },
          { label: "Add customer", icon: <UserPlus />, onPick: pick("Add customer") },
          { label: "Picture", icon: <Image />, onPick: pick("Picture") },
        ]}
      />
      <p aria-live="polite" className="text-[13px] text-muted-foreground">{last ? `You picked: ${last}` : "Press the button"}</p>
    </div>
  )
}
