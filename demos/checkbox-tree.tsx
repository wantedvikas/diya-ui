import { CheckboxTree } from "@/components/ui/checkbox-tree"

const items = [
  {
    id: "orders",
    label: "Orders",
    children: [
      { id: "orders.see", label: "See orders" },
      { id: "orders.edit", label: "Change orders" },
      { id: "money", label: "Money", children: [{ id: "money.refund", label: "Give refunds" }, { id: "money.discount", label: "Give discounts" }] },
    ],
  },
  { id: "team", label: "Team", children: [{ id: "team.see", label: "See the team" }, { id: "team.invite", label: "Invite people" }] },
]

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 raised-4">
      <CheckboxTree aria-label="What this role can do" items={items} defaultValue={["orders.see", "orders.edit", "money.discount"]} />
    </div>
  )
}
