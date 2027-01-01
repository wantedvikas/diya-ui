import { ShortcutRecorder } from "@/components/ui/shortcut-recorder"

const rows = [
  { name: "Search", keys: "Meta+K" },
  { name: "New order", keys: "Shift+Meta+N" },
  { name: "Print the bill", keys: "" },
]

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-3.5 rounded-2xl bg-card p-5 raised-4">
      {rows.map(({ name, keys }) => (
        <div key={name} className="flex items-center justify-between gap-4 text-sm font-medium">
          {name}
          <ShortcutRecorder aria-label={name} defaultValue={keys} className="w-44" />
        </div>
      ))}
    </div>
  )
}
