import { Vote } from "@/components/ui/vote"

export default function Demo() {
  return (
    <div className="flex w-full max-w-md items-center gap-5 rounded-2xl bg-card p-5 raised-4">
      <Vote score={128} defaultValue={1} />
      <div className="grid gap-1 text-sm">
        <p className="font-semibold">Let customers change the delivery address</p>
        <p className="text-muted-foreground">Until the order is packed. Asked for by Meera.</p>
      </div>
    </div>
  )
}
