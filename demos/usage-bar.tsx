"use client" // format is a function, and only client components can take one

import { UsageBar } from "@/components/ui/usage-bar"

// Sample numbers.
export default function Demo() {
  return (
    <UsageBar
      label="Storage"
      max={100}
      format={(n) => `${n} GB`}
      items={[{ label: "Photos", value: 34 }, { label: "Videos", value: 22 }, { label: "Invoices", value: 8 }, { label: "Backups", value: 5 }]}
      className="max-w-md rounded-2xl bg-card p-6 raised-4"
    />
  )
}
