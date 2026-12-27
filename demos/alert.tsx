"use client"

import { useState } from "react"

import { Alert } from "@/components/ui/alert"

export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="grid w-full max-w-md gap-5">
      {open && (
        <Alert title="A new version is ready" onClose={() => setOpen(false)}>
          Reload the page to get it.
        </Alert>
      )}
      <Alert variant="success" title="Changes saved" />
      <Alert variant="warning" title="Your trial ends in 3 days">
        Pick a plan to keep your projects.
      </Alert>
      <Alert variant="destructive" title="Payment did not go through">
        Check the card details and try again.
      </Alert>
    </div>
  )
}
