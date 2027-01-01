import { Button } from "@/components/ui/button"
import { FeatureTable } from "@/components/ui/feature-table"

export default function Demo() {
  return (
    <FeatureTable
      featured="shop"
      plans={[
        { id: "stall", name: "Stall", price: "₹0" },
        { id: "shop", name: "Shop", price: "₹499", action: <Button size="sm" variant="primary">Choose</Button> },
        { id: "chain", name: "Chain", price: "₹1,999" },
      ]}
      groups={[
        { title: "Selling", rows: [
          { label: "Products", values: ["20", "500", "No limit"] },
          { label: "Online orders", values: [true, true, true] },
          { label: "Own address", values: [false, true, true] },
        ] },
        { title: "Help", rows: [
          { label: "Mail", values: [true, true, true] },
          { label: "Phone", values: [false, false, true] },
        ] },
      ]}
      className="max-w-2xl"
    />
  )
}
