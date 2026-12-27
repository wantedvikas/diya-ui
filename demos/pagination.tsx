"use client"

import { useState } from "react"

import { Pagination } from "@/components/ui/pagination"

export default function Demo() {
  const [page, setPage] = useState(4)
  return <Pagination page={page} count={12} onPageChange={setPage} />
}
