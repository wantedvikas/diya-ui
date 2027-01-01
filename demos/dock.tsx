"use client"

import { useState } from "react"
import { Calendar, Camera, House, Mail, Music } from "lucide-react"

import { Dock } from "@/components/ui/dock"

const apps = [{ label: "Home", icon: <House /> }, { label: "Mail", icon: <Mail /> }, { label: "Calendar", icon: <Calendar /> }, { label: "Camera", icon: <Camera /> }, { label: "Music", icon: <Music /> }]

export default function Demo() {
  const [at, setAt] = useState("Home")
  return <Dock aria-label="Apps" size={44} items={apps.map((app) => ({ ...app, active: app.label === at, onPick: () => setAt(app.label) }))} />
}
