import * as React from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"

/** Pass highlighted HTML or elements as children to add colour, for example from Shiki. */
export function CodeBlock({
  code,
  title,
  lineNumbers = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { code: string; title?: string; lineNumbers?: boolean }) {
  return (
    <div data-slot="code-block" className={cn("relative w-full rounded-xl bg-well text-[13px] carved", className)} {...props}>
      {title && <div className="border-b px-5 py-3 font-mono text-xs text-muted-foreground">{title}</div>}
      <CopyButton value={code} size="icon-sm" className={cn("absolute top-2 right-2.5 z-10", !title && "top-2.5")} />
      <div tabIndex={0} className="flex max-h-[28rem] overflow-auto rounded-xl focus-visible:outline-2 focus-visible:outline-ring">
        {lineNumbers && (
          <pre aria-hidden className="py-4 pl-5 text-right font-mono leading-relaxed text-muted-foreground/70 select-none">
            {code.trimEnd().split("\n").map((_, i) => i + 1).join("\n")}
          </pre>
        )}
        {children ?? (
          <pre className="flex-1 px-5 py-4 pr-14 font-mono leading-relaxed">
            <code>{code.trimEnd()}</code>
          </pre>
        )}
      </div>
    </div>
  )
}
