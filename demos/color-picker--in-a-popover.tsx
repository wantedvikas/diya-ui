"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ColorPicker } from "@/components/ui/color-picker"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function Demo() {
  const [color, setColor] = useState("#0E8A6E")
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="font-mono">
          <span className="size-5 rounded-md" style={{ backgroundColor: color }} />
          {color}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto">
        <ColorPicker value={color} onValueChange={setColor} />
      </PopoverContent>
    </Popover>
  )
}
