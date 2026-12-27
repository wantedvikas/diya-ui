import Link from "next/link"

import { demos } from "@/site/generated"
import { Lazy } from "@/site/lazy"
import { groups } from "@/site/nav"

/** Every component, live but not clickable, in one grid per group. */
export function Gallery() {
  return groups.map((group) => (
    <section key={group.name} className="grid gap-5">
      <h2 className="text-lg font-semibold">{group.name}</h2>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
        {group.items.map(({ slug, title }) => {
          const demo = demos.find((d) => d.id === slug)!
          return (
            <div key={slug} className="group relative grid gap-2">
              <div inert className="relative h-52 overflow-hidden rounded-2xl bg-panel transition-[box-shadow] duration-200 group-hover:raised-4">
                <div className="absolute top-1/2 left-1/2 grid w-[143%] -translate-1/2 scale-70 place-items-center px-6">
                  <Lazy>
                    <demo.Demo />
                  </Lazy>
                </div>
              </div>
              {/* The link covers the card instead of wrapping it: some previews have links of their own. */}
              <Link href={`/components/${slug}/`} prefetch={false} className="rounded-lg text-sm after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring">
                {title}
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  ))
}
