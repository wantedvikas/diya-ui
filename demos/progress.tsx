"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export default function Demo() {
  const [value, setValue] = useState(64)
  return (
    <div className="grid w-full max-w-sm gap-7">
      <Progress label="Uploading 12 photos" value={value} />
      <Progress label="Getting ready" />
      <Button className="justify-self-start" onClick={() => setValue(value >= 100 ? 0 : Math.min(100, value + 18))}>
        {value >= 100 ? "Start again" : "Add progress"}
      </Button>
    </div>
  )
}
