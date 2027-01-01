import { InlineEdit } from "@/components/ui/inline-edit"

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-1 rounded-2xl bg-card p-6 raised-4">
      <InlineEdit aria-label="Project name" defaultValue="Diwali campaign" className="text-xl font-semibold" />
      <InlineEdit aria-label="Description" defaultValue="Posters, lamps and the shop window" className="text-sm" />
      <InlineEdit aria-label="Owner" placeholder="Add an owner" className="text-sm" />
    </div>
  )
}
