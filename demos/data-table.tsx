"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { DataTable, type Column } from "@/components/ui/data-table"

const names = ["Asha Rao", "Kabir Shah", "Meera Iyer", "Arjun Nair", "Sara Khan", "Rohan Das", "Nisha Patel", "Dev Joshi", "Isha Menon", "Omar Ali", "Tara Bose", "Veer Gill"]
const rows = names.map((name, i) => ({ id: String(1042 + i), name, amount: 240 + ((i * 737) % 2900), status: ["Paid", "Waiting", "Paid", "Returned"][i % 4] }))
type Order = (typeof rows)[number]

const columns: Column<Order>[] = [
  { key: "id", label: "Order" },
  { key: "name", label: "Customer" },
  { key: "status", label: "Status", format: (status) => <Badge dot variant={status === "Paid" ? "success" : status === "Returned" ? "destructive" : "warning"}>{status}</Badge> },
  { key: "amount", label: "Amount", align: "right", format: (n) => `₹${n.toLocaleString("en-IN")}` },
]

export default function Demo() {
  const [selected, setSelected] = useState(["1043"])
  return <DataTable aria-label="Orders" columns={columns} rows={rows} pageSize={5} selected={selected} onSelectedChange={setSelected} className="max-w-2xl" />
}
