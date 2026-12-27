"use client"

import { Camera, FileText, UserPlus } from "lucide-react"

import { SpeedDial, SpeedDialAction } from "@/components/ui/speed-dial"

export default function Demo() {
  return (
    <SpeedDial label="Create">
      <SpeedDialAction label="Take a photo"><Camera /></SpeedDialAction>
      <SpeedDialAction label="New invoice"><FileText /></SpeedDialAction>
      <SpeedDialAction label="Add customer"><UserPlus /></SpeedDialAction>
    </SpeedDial>
  )
}
