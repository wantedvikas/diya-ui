import { Minus, Plus, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function Demo() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button size="icon" aria-label="Zoom in">
        <Plus />
      </Button>
      <Button size="icon" aria-label="Zoom out">
        <Minus />
      </Button>
      <Button size="icon" aria-label="Reset zoom">
        <RotateCcw />
      </Button>
    </ButtonGroup>
  )
}
