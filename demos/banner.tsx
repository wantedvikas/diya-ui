"use client"

import { useState } from "react"

import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"

export default function Demo() {
  const [show, setShow] = useState(true)
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-card raised-4">
      {show && <Banner onClose={() => setShow(false)} action={<a href="#">See the dates</a>}>We are closed from 12 to 15 January.</Banner>}
      <div className="grid min-h-40 place-items-center p-6 text-sm text-muted-foreground">
        {show ? "Your page" : <Button size="sm" onClick={() => setShow(true)}>Show again</Button>}
      </div>
    </div>
  )
}
