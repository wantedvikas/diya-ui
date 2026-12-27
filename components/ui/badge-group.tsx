import * as React from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

export function BadgeGroup({
  label,
  href,
  className,
  children,
}: {
  label: React.ReactNode
  href?: string
  className?: string
  children: React.ReactNode
}) {
  const Comp = href ? "a" : "div"
  return (
    <Comp
      href={href}
      data-slot="badge-group"
      className={cn(
        "group inline-flex w-fit items-center gap-2.5 rounded-lg py-1 pr-3 pl-1 text-[13px] bg-card raised-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring",
        href && "transition-[box-shadow,translate] duration-100 active:pressed-1",
        className
      )}
    >
      <Badge variant="primary">{label}</Badge>
      {children}
      {href && <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
    </Comp>
  )
}
