"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Kbd } from "@/components/ui/kbd"
import { SocialButton } from "@/components/ui/social-button"
import { Logo } from "@/site/logo"
import { groups, repo } from "@/site/nav"
import { SideNav } from "@/site/side-nav"
import { ThemeToggle } from "@/site/theme-toggle"

export function Header() {
  const router = useRouter()
  const path = usePathname()
  const [search, setSearch] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => setMenu(false), [path])
  useEffect(() => {
    const open = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return
      e.preventDefault()
      setSearch((s) => !s)
    }
    document.addEventListener("keydown", open)
    return () => document.removeEventListener("keydown", open)
  }, [])

  const go = (href: string) => {
    setSearch(false)
    router.push(href)
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-3 px-4 sm:gap-5 sm:px-6">
        <Drawer open={menu} onOpenChange={setMenu}>
          <DrawerTrigger asChild>
            <Button size="icon" variant="ghost" aria-label="Menu" className="-ml-2 lg:hidden">
              <Menu />
            </Button>
          </DrawerTrigger>
          <DrawerContent side="left" aria-describedby={undefined}>
            <DrawerTitle>Components</DrawerTitle>
            <SideNav />
          </DrawerContent>
        </Drawer>
        <Link href="/" className="flex items-center gap-2.5 rounded-md font-semibold">
          <Logo className="size-5.5" /> <span className="max-[380px]:sr-only">Diya UI</span>
        </Link>
        <nav aria-label="Main" className="ml-3 hidden gap-6 text-sm text-muted-foreground md:flex [&>a:hover]:text-foreground [&>a[aria-current=page]]:text-foreground">
          <Link href="/components/" aria-current={path.startsWith("/components") ? "page" : undefined}>Components</Link>
          <Link href="/docs/" aria-current={path.startsWith("/docs") ? "page" : undefined}>Install</Link>
        </nav>
        <button
          type="button"
          onClick={() => setSearch(true)}
          className="ml-auto flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-well pr-1.5 pl-3 text-sm text-muted-foreground carved focus-visible:outline-2 focus-visible:outline-ring sm:w-56"
        >
          <Search className="size-4" /> <span className="max-sm:sr-only">Search</span>
          <Kbd className="ml-auto max-sm:hidden">⌘K</Kbd>
        </button>
        <SocialButton provider="github" size="icon-sm" aria-label="GitHub" className="max-sm:hidden" onClick={() => window.open(repo, "_blank", "noopener")} />
        <ThemeToggle />
      </div>
      <CommandDialog open={search} onOpenChange={setSearch} title="Search components">
        <CommandInput placeholder="Search components" />
        <CommandList>
          <CommandEmpty>Nothing found</CommandEmpty>
          {groups.map((group) => (
            <CommandGroup key={group.name} heading={group.name}>
              {group.items.map((item) => (
                <CommandItem key={item.slug} value={item.title} onSelect={() => go(`/components/${item.slug}/`)}>
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </header>
  )
}
