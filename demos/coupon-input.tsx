"use client"

import { CouponInput } from "@/components/ui/coupon-input"

// Stands in for your server.
async function check(code: string) {
  await new Promise((ok) => setTimeout(ok, 900))
  if (code !== "DIYA20") throw new Error("This code does not exist.")
  return "You save ₹240"
}

export default function Demo() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <CouponInput onApply={check} />
      <p className="text-[13px] text-muted-foreground">Try DIYA20, or any other word.</p>
    </div>
  )
}
