import { Home } from "lucide-react"

import { Breadcrumb } from "@/components/ui/breadcrumb"

export default function Demo() {
  return (
    <div className="grid justify-items-center gap-6">
      <Breadcrumb items={[{ label: <Home aria-label="Home" />, href: "#" }, { label: "Shop", href: "#" }, { label: "Kurtas" }]} />
      <Breadcrumb
        max={3}
        items={[
          { label: "Docs", href: "#" },
          { label: "Guides", href: "#" },
          { label: "Payments", href: "#" },
          { label: "Refunds", href: "#" },
          { label: "Partial refunds" },
        ]}
      />
    </div>
  )
}
