"use client"

import { useState } from "react"
import { Eye, EyeOff, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { InputGroup, InputGroupInput, InputGroupText } from "@/components/ui/input-group"

export default function Demo() {
  const [shown, setShown] = useState(false)
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <Search />
        <InputGroupInput placeholder="Search orders" aria-label="Search orders" />
      </InputGroup>
      <InputGroup>
        <InputGroupText>https://</InputGroupText>
        <InputGroupInput defaultValue="example.com" aria-label="Website" />
        <CopyButton value="https://example.com" size="icon-sm" className="-mr-1.5" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput type={shown ? "text" : "password"} defaultValue="sample-text" aria-label="Password" />
        <Button
          size="icon-sm"
          variant="ghost"
          className="-mr-1.5"
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOff /> : <Eye />}
        </Button>
      </InputGroup>
      <InputGroup>
        <InputGroupText>₹</InputGroupText>
        <InputGroupInput inputMode="decimal" placeholder="0.00" aria-label="Amount" />
        <InputGroupText>INR</InputGroupText>
      </InputGroup>
    </div>
  )
}
