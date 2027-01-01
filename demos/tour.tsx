"use client"

import { useState } from "react"
import { Package, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Tour } from "@/components/ui/tour"

export default function Demo() {
  const [step, setStep] = useState<number | null>(null)
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-8">
      <div className="grid w-full gap-4 rounded-2xl bg-card p-5 raised-4">
        <div className="flex gap-3">
          <InputGroup id="tour-search" className="flex-1"><Search /><InputGroupInput aria-label="Search" placeholder="Search orders" /></InputGroup>
          <Button id="tour-new" size="icon" aria-label="New order"><Plus /></Button>
        </div>
        <p id="tour-order" className="flex items-center gap-3 rounded-xl bg-panel px-4 py-3.5 text-sm font-medium"><Package className="size-4" /> Order 1042 <span className="ml-auto font-normal text-muted-foreground">Packed</span></p>
      </div>
      <Button variant="primary" onClick={() => setStep(0)}>Show me around</Button>
      <Tour
        step={step}
        onStepChange={setStep}
        steps={[
          { target: "#tour-search", title: "Find any order", text: "Type a number, a name or a city." },
          { target: "#tour-new", title: "Add one by hand", text: "For people who order by phone." },
          { target: "#tour-order", title: "See where it is", text: "The word on the right changes by itself." },
        ]}
      />
    </div>
  )
}
