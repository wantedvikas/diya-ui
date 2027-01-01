"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Cart, type CartItem } from "@/components/ui/cart"

export default function Demo() {
  const [items, setItems] = useState<CartItem[]>([
    { id: "1", name: "Dune print", note: "A3", price: 640, quantity: 1, image: "/images/dunes.svg" },
    { id: "2", name: "Forest print", note: "A4", price: 380, quantity: 2, image: "/images/forest.svg" },
  ])
  return (
    <Cart items={items} onItemsChange={setItems} format={(n) => `₹${n.toLocaleString("en-IN")}`} extras={[{ label: "Delivery", value: 60 }]} className="max-w-sm">
      <Button variant="primary" size="lg">Go to payment</Button>
    </Cart>
  )
}
