import { Plus } from "lucide-react"

import { AccountSwitcher } from "@/components/ui/account-switcher"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

export default function Demo() {
  return (
    <AccountSwitcher
      className="max-w-64"
      accounts={[
        { id: "mumbai", name: "Kesar Store", detail: "Mumbai" },
        { id: "pune", name: "Lake Lamps", detail: "Pune" },
        { id: "me", name: "Asha Rao", detail: "Personal" },
      ]}
    >
      <DropdownMenuItem><Plus /> Add a shop</DropdownMenuItem>
    </AccountSwitcher>
  )
}
