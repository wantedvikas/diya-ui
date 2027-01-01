"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CookieConsent } from "@/components/ui/cookie-consent"

export default function Demo() {
  const [allowed, setAllowed] = useState<string[]>()
  if (allowed)
    return (
      <div className="grid justify-items-center gap-4 text-sm">
        Allowed: {allowed.join(", ")}
        <Button size="sm" onClick={() => setAllowed(undefined)}>Ask again</Button>
      </div>
    )
  // static keeps it inside this example. Leave it out on a real page.
  return (
    <CookieConsent
      className="static w-full"
      onSave={setAllowed}
      groups={[
        { id: "needed", label: "Needed", text: "Sign in and cart", required: true },
        { id: "numbers", label: "Numbers", text: "Which pages people read" },
        { id: "ads", label: "Ads", text: "Offers on other sites" },
      ]}
    />
  )
}
