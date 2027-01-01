"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { Ellipsis, Mail, MessageCircle, Send, Share2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const row =
  "flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring [&_svg]:size-4 [&_svg]:text-muted-foreground"

export function ShareButton({
  url,
  text = "",
  children = "Share",
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<typeof PopoverTrigger> & VariantProps<typeof buttonVariants> & { url: string; text?: string }) {
  const both = encodeURIComponent(text ? `${text} ${url}` : url)
  const apps = [
    { name: "WhatsApp", icon: <MessageCircle />, href: `https://wa.me/?text=${both}` },
    { name: "Telegram", icon: <Send />, href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
    { name: "Email", icon: <Mail />, href: `mailto:?body=${both}` },
  ]
  return (
    <Popover>
      <PopoverTrigger data-slot="share-button" className={cn(buttonVariants({ variant, size }), className)} {...props}>
        <Share2 /> {children}
      </PopoverTrigger>
      <PopoverContent aria-label="Share" className="grid gap-3">
        <div className="flex gap-2">
          <Input readOnly value={url} aria-label="Link" onFocus={(e) => e.target.select()} />
          <CopyButton value={url} />
        </div>
        <div className="grid">
          {apps.map(({ name, icon, href }) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" className={row}>
              {icon} {name}
            </a>
          ))}
          {/* The popover only opens in the browser, so navigator is always there. */}
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button type="button" className={cn(row)} onClick={() => navigator.share({ url, text }).catch(() => {})}>
              <Ellipsis /> Other apps
            </button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
