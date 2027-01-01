import { OrgChart } from "@/components/ui/org-chart"

export default function Demo() {
  return (
    <OrgChart
      root={{
        id: "1", name: "Asha Rao", role: "Owner",
        team: [
          { id: "2", name: "Kabir Shah", role: "Shop", team: [{ id: "4", name: "Sara Khan", role: "Counter" }, { id: "5", name: "Dev Joshi", role: "Stock" }] },
          { id: "3", name: "Meera Iyer", role: "Online" },
        ],
      }}
    />
  )
}
