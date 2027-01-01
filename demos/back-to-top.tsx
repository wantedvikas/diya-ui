"use client"

import { useRef } from "react"

import { BackToTop } from "@/components/ui/back-to-top"

const notes = ["Wipe the glass with a dry cloth.", "Fill oil up to the mark.", "Trim the wick to 5 mm.", "Light it away from curtains.", "Let it cool before you move it.", "Keep a spare wick in the box.", "Store it upright.", "Change the oil once a month."]

export default function Demo() {
  const box = useRef<HTMLDivElement>(null)
  return (
    <div className="relative w-full max-w-sm rounded-2xl bg-card raised-4">
      <div ref={box} tabIndex={0} role="region" aria-label="Lamp care" className="h-64 overflow-auto rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-ring">
        <p className="mb-4 font-semibold">Lamp care. Scroll down.</p>
        <ol className="grid gap-4 text-sm">
          {notes.map((note, i) => (
            <li key={note} className="rounded-lg bg-well p-4 carved">{i + 1}. {note}</li>
          ))}
        </ol>
      </div>
      <BackToTop container={box} after={60} />
    </div>
  )
}
