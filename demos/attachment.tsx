"use client"

import { useEffect, useState } from "react"

import { Attachment } from "@/components/ui/attachment"

export default function Demo() {
  const [progress, setProgress] = useState(64)
  const [failed, setFailed] = useState(true)
  useEffect(() => {
    if (failed || progress >= 100) return
    const timer = setTimeout(() => setProgress(progress + 6), 200)
    return () => clearTimeout(timer)
  }, [failed, progress])
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Attachment name="invoice-1042.pdf" size={248000} onRemove={() => {}} />
      <Attachment name="shop-window.mov" size={48200000} progress={failed ? 64 : progress} onRemove={() => {}} />
      <Attachment
        name="stock-december.xlsx"
        size={91000}
        error={failed ? "The connection was lost" : undefined}
        onRetry={() => setFailed(false)}
        onRemove={() => {}}
      />
    </div>
  )
}
