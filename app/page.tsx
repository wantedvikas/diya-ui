import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Console } from "@/site/console"
import { Gallery } from "@/site/gallery"
import { count } from "@/site/nav"

export default function Page() {
  return (
    <main id="main" className="mx-auto grid max-w-6xl gap-20 px-4 pt-14 sm:px-6 sm:pt-20">
      <section className="grid items-center gap-14 lg:grid-cols-[1fr_auto]">
        <div className="grid max-w-xl gap-7">
        <h1 className="text-5xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">{count} React components under one light</h1>
        <p className="text-lg text-muted-foreground">
          Diya UI is an open source set for shadcn/ui and Tailwind CSS, in light and dark. Turn the knob and every shadow on the page follows.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" variant="primary">
            <Link href="/components/">Browse components</Link>
          </Button>
          <Button asChild size="lg">
            <Link href="/docs/">Install</Link>
            </Button>
          </div>
        </div>
        <Console />
      </section>
      <Gallery />
    </main>
  )
}
