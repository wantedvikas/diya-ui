"use client"

import { AsyncButton } from "@/components/ui/async-button"

// Stand-ins for your own requests.
const save = () => new Promise((ok) => setTimeout(ok, 1400))
const fail = () => new Promise((_, no) => setTimeout(no, 1400))

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      <AsyncButton variant="primary" onClick={save} className="min-w-36">
        Save changes
      </AsyncButton>
      <AsyncButton onClick={fail} pending="Sending" className="min-w-36">
        This one fails
      </AsyncButton>
    </div>
  )
}
