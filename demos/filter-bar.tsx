"use client"

import { useState } from "react"
import { ArrowDownWideNarrow } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FilterBar } from "@/components/ui/filter-bar"

const all = [
  { id: "paid", label: "Paid" },
  { id: "week", label: "This week" },
  { id: "above", label: "Above ₹500" },
]

export default function Demo() {
  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState(all)
  return (
    <FilterBar
      className="max-w-xl"
      placeholder="Search orders"
      search={search}
      onSearchChange={setSearch}
      filters={filters}
      onRemove={(id) => setFilters(filters.filter((f) => f.id !== id))}
    >
      <Button>
        <ArrowDownWideNarrow /> Newest
      </Button>
      {filters.length < all.length && (
        <Button variant="link" onClick={() => setFilters(all)}>
          Reset
        </Button>
      )}
    </FilterBar>
  )
}
