"use client"

import { SlideButton } from "@/components/ui/slide-button"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <SlideButton done="Paid" onConfirm={() => {}}>Slide to pay ₹499</SlideButton>
      <SlideButton disabled>Add an address first</SlideButton>
    </div>
  )
}
