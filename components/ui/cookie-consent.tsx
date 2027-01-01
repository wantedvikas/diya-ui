"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

/** Sits at the bottom of the page. Show it only while nothing is saved yet. */
export function CookieConsent({
  groups,
  onSave,
  className,
  children = "We use cookies to keep you signed in. With your OK, also to see which pages help.",
  ...props
}: React.ComponentProps<"section"> & { groups: { id: string; label: string; text: string; required?: boolean }[]; onSave: (allowed: string[]) => void }) {
  const needed = groups.filter((g) => g.required).map((g) => g.id)
  const [choose, setChoose] = React.useState(false)
  const [on, setOn] = React.useState(needed) // everything else starts off
  const id = React.useId()
  return (
    <section
      data-slot="cookie-consent"
      aria-label="Cookies"
      className={cn("fixed inset-x-4 bottom-4 z-40 mx-auto grid max-w-md animate-fade-in gap-4 rounded-2xl bg-popover p-5 text-sm text-popover-foreground floating", className)}
      {...props}
    >
      <div>{children}</div>
      {choose && (
        <ul className="grid animate-fade-in border-t">
          {groups.map((group) => (
            <li key={group.id} className="flex items-center gap-4 border-b py-3">
              <label htmlFor={id + group.id} className="grid flex-1">
                <span className="font-medium">{group.label}</span>
                <span className="text-[13px] text-muted-foreground">{group.text}</span>
              </label>
              <Switch
                id={id + group.id}
                disabled={group.required}
                checked={on.includes(group.id)}
                onCheckedChange={(add) => setOn(add ? [...on, group.id] : on.filter((x) => x !== group.id))}
              />
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-3 [&>*]:flex-1">
        {choose ? (
          <Button variant="primary" onClick={() => onSave(on)}>Save my choice</Button>
        ) : (
          <>
            {/* Yes and no look the same on purpose. */}
            <Button onClick={() => onSave(needed)}>Only needed</Button>
            <Button onClick={() => onSave(groups.map((g) => g.id))}>Allow all</Button>
            <Button variant="ghost" onClick={() => setChoose(true)}>Choose</Button>
          </>
        )}
      </div>
    </section>
  )
}
