"use client"

import { SignaturePad } from "@/components/ui/signature-pad"

const signed = [
  "M46 118Q52 84 66 62Q76 48 80 60Q84 82 74 108Q66 130 56 128Q50 122 66 106Q86 90 104 92Q112 94 106 108Q100 120 108 120Q118 116 124 100Q128 92 130 100Q128 116 134 118Q144 114 150 98Q156 90 158 100Q156 118 164 118Q176 112 184 96Q196 86 200 96Q198 114 206 118Q222 118 246 102",
  "M92 138Q160 128 262 126",
]

export default function Demo() {
  return (
    <div className="w-full max-w-sm">
      <SignaturePad defaultValue={signed} />
    </div>
  )
}
