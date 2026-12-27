"use client"

import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      <Button onClick={() => toast("Link copied")}>Plain</Button>
      <Button onClick={() => toast.success("Changes saved", { description: "Everyone on the team can see them." })}>Success</Button>
      <Button onClick={() => toast.error("Could not save", { description: "Check your connection and try again." })}>Error</Button>
      <Button onClick={() => toast("Order deleted", { action: { label: "Undo", onClick: () => toast.success("Order is back") } })}>With undo</Button>
      <Toaster />
    </div>
  )
}
