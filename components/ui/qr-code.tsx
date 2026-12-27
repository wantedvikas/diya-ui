import * as React from "react"
import { QRCodeSVG } from "qrcode.react"

import { cn } from "@/lib/utils"

export function QRCode({
  value,
  size = 168,
  className,
  "aria-label": label = "QR code",
  ...props
}: React.ComponentProps<"div"> & { value: string; size?: number }) {
  return (
    <div data-slot="qr-code" className={cn("w-fit rounded-2xl bg-card p-4 raised-4", className)} {...props}>
      {/* Always dark on light: many scanners cannot read an inverted code. */}
      <div role="img" aria-label={label} className="rounded-lg bg-[#FAF9F7] p-3">
        <QRCodeSVG value={value} size={size} level="M" fgColor="#1C1B1A" bgColor="#FAF9F7" />
      </div>
    </div>
  )
}
