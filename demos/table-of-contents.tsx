"use client"

import { useRef } from "react"

import { TableOfContents } from "@/components/ui/table-of-contents"

const parts = [
  { id: "toc-clean", label: "Clean it", text: "Take out the old wick. Wash the lamp in warm water with a drop of soap, and let it dry for an hour." },
  { id: "toc-brass", label: "Brass", level: 2 as const, text: "Rub dark spots with lemon and salt. Rinse at once." },
  { id: "toc-clay", label: "Clay", level: 2 as const, text: "Put new clay lamps in water for two hours. They drink less oil afterwards." },
  { id: "toc-fill", label: "Fill it", text: "Pour oil up to the mark. Ghee burns slower and smells better, but costs more." },
  { id: "toc-light", label: "Light it", text: "Let the wick soak for five minutes, then light the tip. Keep it away from curtains." },
]

export default function Demo() {
  const box = useRef<HTMLDivElement>(null)
  return (
    <div className="grid w-full max-w-xl grid-cols-[minmax(0,1fr)_auto] items-start gap-5 sm:gap-8">
      <div ref={box} tabIndex={0} role="region" aria-label="Lamp guide" className="grid h-72 gap-7 overflow-y-auto rounded-2xl bg-card p-6 text-sm raised-4 focus-visible:outline-2 focus-visible:outline-ring">
        {parts.map((part) => (
          <section key={part.id}>
            <h3 id={part.id} className="mb-2 scroll-mt-6 text-base font-semibold">{part.label}</h3>
            <p className="min-h-24 leading-relaxed text-muted-foreground">{part.text}</p>
          </section>
        ))}
      </div>
      <TableOfContents container={box} items={parts} className="pt-4" />
    </div>
  )
}
