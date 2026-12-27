import { AlignCenter, AlignLeft, AlignRight, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ButtonGroup>
        <Button>Years</Button>
        <Button>Months</Button>
        <Button>Days</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Align text">
        <Button size="icon" aria-label="Left">
          <AlignLeft />
        </Button>
        <Button size="icon" aria-label="Center">
          <AlignCenter />
        </Button>
        <Button size="icon" aria-label="Right">
          <AlignRight />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Save draft</Button>
        <Button size="icon" aria-label="More save options">
          <ChevronDown />
        </Button>
      </ButtonGroup>
    </div>
  )
}
