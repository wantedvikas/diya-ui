"use client"

import { useState } from "react"
import { ChartColumn, Flame, Inbox, PanelLeft, Settings, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem } from "@/components/ui/sidebar"

const items = [
  { label: "Orders", icon: <Inbox />, badge: <Badge>12</Badge> },
  { label: "Customers", icon: <Users /> },
  { label: "Reports", icon: <ChartColumn /> },
  { label: "Settings", icon: <Settings /> },
]

export default function Demo() {
  const [active, setActive] = useState("Orders")
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="h-96">
      <Sidebar collapsed={collapsed}>
        <SidebarHeader>
          <Flame className="size-6 shrink-0 text-primary" /> Kesar Store
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup label="Shop">
            {items.map(({ label, icon, badge }) => (
              <SidebarItem
                key={label}
                href={`#${label}`}
                icon={icon}
                badge={badge}
                active={active === label}
                onClick={(e) => {
                  e.preventDefault()
                  setActive(label)
                }}
              >
                {label}
              </SidebarItem>
            ))}
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Button size="icon" variant="ghost" aria-label={collapsed ? "Open sidebar" : "Close sidebar"} onClick={() => setCollapsed(!collapsed)}>
            <PanelLeft />
          </Button>
        </SidebarFooter>
      </Sidebar>
    </div>
  )
}
