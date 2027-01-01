"use client"

import { useState } from "react"

import { RatingBreakdown } from "@/components/ui/rating-breakdown"

// Sample numbers.
export default function Demo() {
  const [stars, setStars] = useState<number | null>(null)
  return <RatingBreakdown counts={[182, 64, 21, 9, 12]} value={stars} onValueChange={setStars} className="max-w-md rounded-2xl bg-card p-6 raised-4" />
}
