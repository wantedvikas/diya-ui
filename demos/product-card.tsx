"use client"

import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/ui/product-card"

export default function Demo() {
  return (
    <ProductCard
      name="Dune print"
      note="A3, on cotton paper"
      image="/images/dunes.svg"
      price="₹640"
      oldPrice="₹800"
      badge={<Badge>20% off</Badge>}
      onAdd={() => new Promise((done) => setTimeout(done, 500))}
      className="max-w-72"
    />
  )
}
