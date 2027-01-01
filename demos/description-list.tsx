import { Badge } from "@/components/ui/badge"
import { DescriptionList } from "@/components/ui/description-list"

export default function Demo() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-card px-6 py-2 raised-4">
      <DescriptionList
        items={[
          { label: "Order", value: "1042", copy: "1042" },
          { label: "Status", value: <Badge dot variant="success">Packed</Badge> },
          { label: "Customer", value: "Nisha Patel" },
          { label: "Send to", value: "14 Lake Road, Nashik 422001", copy: "14 Lake Road, Nashik 422001" },
          { label: "Paid", value: "₹1,240 by card" },
        ]}
      />
    </div>
  )
}
