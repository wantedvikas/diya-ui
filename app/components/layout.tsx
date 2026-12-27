import { SideNav } from "@/site/side-nav"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[1320px] gap-12 px-4 sm:px-6">
      <aside className="sticky top-16 -ml-3 hidden h-[calc(100dvh-4rem)] w-52 shrink-0 overflow-y-auto py-8 pr-3 pl-3 [scrollbar-width:thin] lg:block">
        <SideNav />
      </aside>
      <main id="main" className="min-w-0 flex-1 py-10">
        {children}
      </main>
    </div>
  )
}
