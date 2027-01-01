import { ThemeSwitch } from "@/components/ui/theme-switch"

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-5 rounded-2xl bg-card p-5 raised-4">
      <div className="grid gap-0.5 text-sm">
        <p className="font-medium">Appearance</p>
        <p className="text-muted-foreground">Changes this whole page.</p>
      </div>
      <ThemeSwitch />
    </div>
  )
}
