"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const orders = [
  { id: "1042", name: "Asha Rao", total: 1840, status: "Paid" },
  { id: "1043", name: "Kabir Sen", total: 620, status: "Pending" },
  { id: "1044", name: "Meera Iyer", total: 2975, status: "Paid" },
  { id: "1045", name: "Dev Patel", total: 410, status: "Failed" },
]
const colors = { Paid: "success", Pending: "warning", Failed: "destructive" } as const

export default function Demo() {
  const [picked, setPicked] = useState(["1044"])
  const [sort, setSort] = useState<{ key: "name" | "total"; dir: "asc" | "desc" }>({ key: "total", dir: "desc" })
  const rows = [...orders].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.dir === "asc" ? 1 : -1))
  const by = (key: "name" | "total") => ({
    sort: sort.key === key && sort.dir,
    onSort: () => setSort({ key, dir: sort.key === key && sort.dir === "asc" ? "desc" : "asc" }),
  })

  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 pr-0">
              <Checkbox
                aria-label="Select all"
                checked={picked.length === orders.length ? true : picked.length ? "indeterminate" : false}
                onCheckedChange={(on) => setPicked(on === true ? orders.map((o) => o.id) : [])}
              />
            </TableHead>
            <TableHead {...by("name")}>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead {...by("total")} className="text-right">
              Total
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((o) => (
            <TableRow key={o.id} data-state={picked.includes(o.id) ? "selected" : undefined}>
              <TableCell className="pr-0">
                <Checkbox
                  aria-label={`Select order ${o.id}`}
                  checked={picked.includes(o.id)}
                  onCheckedChange={(on) => setPicked(on ? [...picked, o.id] : picked.filter((id) => id !== o.id))}
                />
              </TableCell>
              <TableCell className="font-medium">{o.name}</TableCell>
              <TableCell>
                <Badge variant={colors[o.status as keyof typeof colors]} dot>
                  {o.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">₹{o.total.toLocaleString("en-IN")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
