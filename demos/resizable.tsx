import { Resizable } from "@/components/ui/resizable"

export default function Demo() {
  return (
    <div className="h-64 w-full max-w-lg overflow-hidden rounded-2xl bg-card text-sm raised-4">
      <Resizable defaultSize={34} aria-label="Resize the list">
        <ul className="grid gap-3 p-5 font-medium">
          <li>Orders</li>
          <li className="text-muted-foreground">Customers</li>
          <li className="text-muted-foreground">Reports</li>
        </ul>
        <Resizable orientation="vertical" defaultSize={58} aria-label="Resize the notes">
          <p className="p-5">Order 1042 is packed and waiting for the courier.</p>
          <p className="p-5 text-muted-foreground">Notes</p>
        </Resizable>
      </Resizable>
    </div>
  )
}
