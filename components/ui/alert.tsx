import * as React from "react"
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const kinds = {
  info: { icon: Info, color: "text-foreground" },
  success: { icon: CircleCheck, color: "text-success" },
  warning: { icon: TriangleAlert, color: "text-warning" },
  destructive: { icon: CircleAlert, color: "text-destructive" },
}

export function Alert({
  variant = "info",
  title,
  onClose,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  variant?: keyof typeof kinds
  title: React.ReactNode
  onClose?: () => void
}) {
  const { icon: Icon, color } = kinds[variant]
  return (
    <div role={variant === "destructive" ? "alert" : "status"} data-slot="alert" className={cn("flex w-full gap-3 rounded-xl bg-card p-4 raised-2 text-sm", className)} {...props}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", color)} />
      <div className="grid flex-1 gap-1">
        <p className="font-medium">{title}</p>
        {children && <div className="text-muted-foreground">{children}</div>}
      </div>
      {onClose && (
        <Button variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={onClose} className="-m-1">
          <X />
        </Button>
      )}
    </div>
  )
}
