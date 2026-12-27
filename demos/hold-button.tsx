"use client"

import { Trash2 } from "lucide-react"

import { HoldButton } from "@/components/ui/hold-button"

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <HoldButton variant="destructive" done="Deleted" onConfirm={() => {}}>
        <Trash2 />
        Hold to delete
      </HoldButton>
      <HoldButton variant="primary" duration={800} done="Published">
        Hold to publish
      </HoldButton>
    </div>
  )
}
