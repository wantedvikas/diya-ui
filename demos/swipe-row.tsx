"use client"

import { useState } from "react"
import { Archive, Trash2 } from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SwipeRow } from "@/components/ui/swipe-row"

const all = [
  { id: "1", name: "Nisha Patel", text: "Did my lamps leave today?" },
  { id: "2", name: "Kabir Shah", text: "Thank you, all arrived" },
  { id: "3", name: "Meera Iyer", text: "Can I change the address?" },
]

export default function Demo() {
  const [mails, setMails] = useState(all)
  const drop = (id: string) => () => setMails(mails.filter((m) => m.id !== id))
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <div className="w-full divide-y overflow-hidden rounded-2xl bg-card raised-4">
        {mails.map((mail) => (
          <SwipeRow key={mail.id} actions={[{ label: "Archive", icon: <Archive />, onPick: drop(mail.id) }, { label: "Delete", icon: <Trash2 />, danger: true, onPick: drop(mail.id) }]}>
            <div className="flex items-center gap-3.5 px-4 py-3.5 text-sm">
              <Avatar name={mail.name} />
              <span className="grid min-w-0"><span className="font-medium">{mail.name}</span><span className="truncate text-muted-foreground">{mail.text}</span></span>
            </div>
          </SwipeRow>
        ))}
        {!mails.length && <p className="p-8 text-center text-sm text-muted-foreground">All done</p>}
      </div>
      {mails.length < 3 ? <Button size="sm" onClick={() => setMails(all)}>Bring them back</Button> : <p className="text-[13px] text-muted-foreground">Drag a row to the left</p>}
    </div>
  )
}
