import type { Metadata } from "next"

import { Gallery } from "@/site/gallery"
import { count } from "@/site/nav"

export const metadata: Metadata = { title: "Components", description: `All ${count} Diya UI components, live.` }

export default function Page() {
  return (
    <div className="grid gap-12">
      <header className="grid gap-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
        <p className="text-muted-foreground">{count} components. Open one for its code and install command.</p>
      </header>
      <Gallery />
    </div>
  )
}
