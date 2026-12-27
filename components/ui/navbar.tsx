"use client"

import * as React from "react"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

export function Navbar({
  brand,
  links,
  current,
  linkComponent: Link = "a",
  className,
  children,
  ...props
}: React.ComponentProps<"header"> & {
  brand: React.ReactNode
  links: { label: string; href: string }[]
  current?: string
  linkComponent?: React.ElementType
}) {
  const [open, setOpen] = React.useState(false)
  const here = (href: string) => (href === current ? "page" : undefined)
  return (
    <header data-slot="navbar" className={cn("@container flex w-full items-center gap-6 rounded-2xl bg-card px-4 py-3 raised-4", className)} {...props}>
      <div className="font-semibold">{brand}</div>
      <nav aria-label="Main" className="hidden slide-track gap-1 before:rounded-md before:bg-well before:carved @xl:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={here(link.href)}
            className="relative rounded-md px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:slide-on aria-[current=page]:text-foreground not-supports-[anchor-scope:--on]:aria-[current=page]:bg-well not-supports-[anchor-scope:--on]:aria-[current=page]:carved"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-3.5">
        {children}
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger aria-label="Menu" className={cn(buttonVariants({ size: "icon" }), "@xl:hidden")}>
            <Menu />
          </DrawerTrigger>
          <DrawerContent aria-describedby={undefined}>
            <DrawerTitle>Menu</DrawerTitle>
            <nav aria-label="Main" className="grid gap-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={here(link.href)} className="rounded-md px-3.5 py-2.5 font-medium hover:bg-secondary aria-[current=page]:bg-well aria-[current=page]:carved">
                  {link.label}
                </Link>
              ))}
            </nav>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  )
}
