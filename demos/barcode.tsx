"use client"

import { useState } from "react"

import { Barcode } from "@/components/ui/barcode"
import { Input } from "@/components/ui/input"

export default function Demo() {
  const [value, setValue] = useState("DIYA-1042")
  return (
    <div className="grid justify-items-center gap-6">
      <Barcode value={value} />
      <Input aria-label="Text of the barcode" value={value} maxLength={14} onChange={(e) => setValue(e.target.value)} className="w-52 text-center font-mono" />
    </div>
  )
}
