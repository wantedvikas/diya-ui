"use client"

import { useState } from "react"

import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioCard, RadioCards } from "@/components/ui/radio-cards"
import { Wizard } from "@/components/ui/wizard"

export default function Demo() {
  const [shop, setShop] = useState("Kesar Store")
  const [plan, setPlan] = useState("stall")
  const [done, setDone] = useState(false)
  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-6 raised-4">
      <Wizard
        finish={done ? "Opened" : "Open the shop"}
        onFinish={() => setDone(true)}
        steps={[
          { title: "Shop", content: <Field label="Name of the shop"><Input required value={shop} onChange={(e) => setShop(e.target.value)} /></Field> },
          {
            title: "Plan",
            content: (
              <RadioCards value={plan} onValueChange={setPlan} aria-label="Plan">
                <RadioCard value="stall" title="Stall" description="Free, up to 50 orders" />
                <RadioCard value="shop" title="Shop" description="₹499 a month, no limit" />
              </RadioCards>
            ),
          },
          { title: "Check", content: <p className="text-sm">{shop} on the {plan === "stall" ? "Stall" : "Shop"} plan.</p> },
        ]}
      />
    </div>
  )
}
