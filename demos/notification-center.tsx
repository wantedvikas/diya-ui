"use client"

import { useState } from "react"
import { Package, Star, Truck } from "lucide-react"

import { NotificationCenter, type Notification } from "@/components/ui/notification-center"

export default function Demo() {
  const [items, setItems] = useState<Notification[]>([
    { id: "1", title: "Order 1043 was paid", text: "12 clay diyas, ₹300", time: "2 min ago", icon: <Package /> },
    { id: "2", title: "New review", text: "Nisha gave the brass lamp 5 stars", time: "1 h ago", icon: <Star /> },
    { id: "3", title: "Courier is late", text: "Order 1036 comes after 6 pm", time: "Yesterday", read: true, icon: <Truck /> },
  ])
  return <NotificationCenter items={items} onItemsChange={setItems} />
}
