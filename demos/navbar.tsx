"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
]

export default function Demo() {
  const [current, setCurrent] = useState("#shop")
  return (
    <Navbar
      brand="Kesar"
      links={links}
      current={current}
      onClick={(e) => {
        const link = (e.target as HTMLElement).closest("a")
        if (!link) return
        e.preventDefault()
        setCurrent(link.getAttribute("href")!)
      }}
    >
      <Button size="sm" variant="primary">
        Sign in
      </Button>
    </Navbar>
  )
}
