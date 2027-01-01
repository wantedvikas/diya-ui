"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Checklist } from "@/components/ui/checklist"

export default function Demo() {
  const [done, setDone] = useState(["name"])
  const finish = (id: string) => <Button size="sm" variant="primary" onClick={() => setDone([...done, id])}>Do it now</Button>
  return (
    <Checklist
      title="Open your shop"
      done={done}
      onDoneChange={setDone}
      steps={[
        { id: "name", title: "Choose a name", text: "You can change it later." },
        { id: "product", title: "Add a product", text: "One photo and a price are enough to start.", action: finish("product") },
        { id: "pay", title: "Choose how you get paid", text: "Card, UPI or cash on delivery.", action: finish("pay") },
        { id: "share", title: "Share the link", text: "Send it to three friends first.", action: finish("share") },
      ]}
      className="max-w-sm"
    />
  )
}
