"use client"

import { useEffect, useState } from "react"

import { ToolCall } from "@/components/ui/tool-call"

export default function Demo() {
  const [state, setState] = useState<"ask" | "running" | "done" | "failed">("ask")
  useEffect(() => {
    if (state !== "running") return
    const timer = setTimeout(() => setState("done"), 1800)
    return () => clearTimeout(timer)
  }, [state])
  return (
    <div className="grid w-full max-w-md gap-4">
      <ToolCall name="find_orders" state="done" input={{ customer: "Nisha Patel" }} output={{ found: 3, latest: 1042 }} />
      <ToolCall
        name="send_refund"
        state={state}
        input={{ order: 1042, amount: 540 }}
        output={state === "done" ? "Refund sent" : state === "failed" ? "You did not allow this" : undefined}
        onAllow={() => setState("running")}
        onDeny={() => setState("failed")}
      />
    </div>
  )
}
