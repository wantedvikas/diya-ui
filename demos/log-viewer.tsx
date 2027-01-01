"use client"

import { useEffect, useState } from "react"

import { LogViewer, type LogLine } from "@/components/ui/log-viewer"

const samples: Omit<LogLine, "time">[] = [
  { level: "info", text: "Order 1042 was paid" },
  { level: "info", text: "Mail sent to nisha@example.com" },
  { level: "warning", text: "Courier took 4.2 s to answer" },
  { level: "info", text: "Order 1043 was made" },
  { level: "error", text: "Payment for order 1043 was refused by the bank" },
  { level: "info", text: "Stock of brass lamp is now 14" },
]
const line = (i: number): LogLine => ({ ...samples[i % samples.length], time: new Date(Date.UTC(2027, 0, 1, 9, 30, i * 7)).toISOString().slice(11, 19) })

export default function Demo() {
  const [count, setCount] = useState(14)
  useEffect(() => {
    const timer = setInterval(() => setCount((n) => Math.min(200, n + 1)), 1800)
    return () => clearInterval(timer)
  }, [])
  return <LogViewer className="max-w-xl" lines={Array.from({ length: count }, (_, i) => line(i))} />
}
