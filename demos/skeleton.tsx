import { Skeleton } from "@/components/ui/skeleton"

export default function Demo() {
  return (
    <div role="status" aria-label="Loading" className="flex w-full max-w-sm items-center gap-4 rounded-2xl bg-card p-5 raised-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid flex-1 gap-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}
