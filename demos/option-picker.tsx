"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { OptionPicker } from "@/components/ui/option-picker"

const options = [
  { name: "Colour", values: [{ label: "Brass", color: "#B98A3A" }, { label: "Clay", color: "#A85A3C" }, { label: "Slate", color: "#4C5257" }] },
  { name: "Size", values: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }] },
]
const inStock = [
  ...["S", "M", "L"].map((Size) => ({ Colour: "Brass", Size })),
  ...["M", "L", "XL"].map((Size) => ({ Colour: "Clay", Size })),
  { Colour: "Slate", Size: "S" },
]

export default function Demo() {
  const [pick, setPick] = useState<Record<string, string>>({ Colour: "Brass", Size: "M" })
  const sold = !inStock.some((v) => v.Colour === pick.Colour && v.Size === pick.Size)
  return (
    <div className="grid w-full max-w-xs gap-7">
      <OptionPicker options={options} inStock={inStock} value={pick} onValueChange={setPick} />
      <Button variant="primary" disabled={sold}>{sold ? "Sold out" : "Add to cart"}</Button>
    </div>
  )
}
