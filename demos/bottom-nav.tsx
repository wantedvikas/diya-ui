import { House, Search, ShoppingBag, User } from "lucide-react"

import { BottomNav } from "@/components/ui/bottom-nav"

export default function Demo() {
  return (
    <BottomNav
      items={[
        { id: "home", label: "Home", icon: <House /> },
        { id: "search", label: "Search", icon: <Search /> },
        { id: "cart", label: "Cart", icon: <ShoppingBag />, count: 2 },
        { id: "me", label: "Me", icon: <User /> },
      ]}
      className="max-w-sm"
    />
  )
}
