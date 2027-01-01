"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"

export type OrgPerson = { id: string; name: string; role?: string; avatar?: string; team?: OrgPerson[] }

function Person({ person, top }: { person: OrgPerson; top?: boolean }) {
  const [open, setOpen] = React.useState(true)
  const team = person.team ?? []
  return (
    <li
      className={cn(
        "relative flex flex-col items-center px-2.5",
        // The line above each person: down to them, and across to the first and last in the row.
        !top && "pt-6 before:absolute before:top-0 before:left-1/2 before:h-6 before:w-px before:bg-border after:absolute after:top-0 after:h-px after:w-full after:bg-border first:after:left-1/2 first:after:w-1/2 last:after:right-1/2 last:after:left-auto last:after:w-1/2 only:after:hidden"
      )}
    >
      <div className="relative flex items-center gap-3 rounded-xl bg-card py-2.5 pr-4.5 pl-2.5 text-sm whitespace-nowrap raised-3">
        <Avatar name={person.name} src={person.avatar} />
        <span className="grid leading-snug">
          <span className="font-semibold">{person.name}</span>
          <span className="text-[13px] text-muted-foreground">{person.role}</span>
        </span>
        {team.length > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`Team of ${person.name}, ${team.length}`}
            onClick={() => setOpen(!open)}
            className="absolute -bottom-3 left-1/2 z-1 grid size-6 -translate-x-1/2 cursor-pointer place-items-center rounded-full bg-card text-muted-foreground raised-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {open ? <Minus className="size-3" /> : <Plus className="size-3" />}
          </button>
        )}
      </div>
      {open && team.length > 0 && (
        <ul className="relative flex animate-fade-in pt-6 before:absolute before:top-0 before:left-1/2 before:h-6 before:w-px before:bg-border">
          {team.map((member) => <Person key={member.id} person={member} />)}
        </ul>
      )}
    </li>
  )
}

export function OrgChart({ root, className, ...props }: React.ComponentProps<"div"> & { root: OrgPerson }) {
  return (
    <div data-slot="org-chart" className={cn("w-full overflow-x-auto pt-2 pb-8", className)} {...props}>
      <ul className="mx-auto w-fit"><Person person={root} top /></ul>
    </div>
  )
}
