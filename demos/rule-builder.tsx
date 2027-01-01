"use client"

import { useState } from "react"

import { passes, RuleBuilder, type RuleField, type RuleSet } from "@/components/ui/rule-builder"

const fields: RuleField[] = [
  { name: "Amount", type: "number" },
  { name: "City", type: "text" },
  { name: "Status", type: "choice", options: ["Paid", "Waiting", "Returned"] },
]
const orders = [
  { Amount: 1240, City: "Mumbai", Status: "Paid" },
  { Amount: 380, City: "Pune", Status: "Waiting" },
  { Amount: 2100, City: "Navi Mumbai", Status: "Waiting" },
  { Amount: 760, City: "Nagpur", Status: "Paid" },
]

export default function Demo() {
  const [rules, setRules] = useState<RuleSet>({
    match: "all",
    rules: [{ field: "Amount", is: "is above", value: "500" }, { field: "City", is: "contains", value: "mumbai" }],
  })
  const found = orders.filter((o) => passes(rules, o, fields)).length
  return (
    <div className="grid w-full max-w-xl gap-5 rounded-2xl bg-card p-6 raised-4">
      <RuleBuilder fields={fields} value={rules} onValueChange={setRules} />
      <p aria-live="polite" className="border-t pt-4 text-sm text-muted-foreground">{found} of {orders.length} orders match</p>
    </div>
  )
}
