"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { groups } from "@/site/nav"

const row =
  "relative rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:slide-on aria-[current=page]:text-foreground"

export function SideNav() {
  const path = usePathname()
  return (
    <nav aria-label="Components" className="grid gap-6">
      {groups.map((group) => (
        <div key={group.name} className="grid slide-track gap-0.5 before:rounded-md before:bg-card before:raised-1">
          <p className="px-3 pb-1 text-[13px] font-medium">{group.name}</p>
          {group.items.map(({ slug, title }) => (
            <Link key={slug} href={`/components/${slug}/`} prefetch={false} aria-current={path.replace(/\/$/, "") === `/components/${slug}` ? "page" : undefined} className={row}>
              {title}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}
