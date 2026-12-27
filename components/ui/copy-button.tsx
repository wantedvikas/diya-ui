"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CopyButton({
  value,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <Button
      size={children ? "default" : "icon"}
      aria-label={children ? undefined : copied ? "Copied" : "Copy"}
      {...props}
      onClick={() => navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {})}
    >
      {copied ? <Check className="animate-spring-in text-success" /> : <Copy />}
      {children && (copied ? "Copied" : children)}
    </Button>
  )
}
