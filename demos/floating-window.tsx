"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { FloatingWindow } from "@/components/ui/floating-window"

export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="relative grid h-80 w-full max-w-xl place-items-center overflow-hidden rounded-2xl bg-well carved">
      {open ? (
        <FloatingWindow title="Notes" defaultPosition={{ x: 28, y: 32 }} defaultSize={{ width: 240, height: 170 }} onClose={() => setOpen(false)}>
          <p>Ask Meera about the boxes.</p>
          <p className="mt-2 text-muted-foreground">Drag me by the bar, or pull the corner.</p>
        </FloatingWindow>
      ) : (
        <Button onClick={() => setOpen(true)}>Open notes</Button>
      )}
    </div>
  )
}
