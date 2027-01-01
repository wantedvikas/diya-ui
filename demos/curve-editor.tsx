import { CurveEditor } from "@/components/ui/curve-editor"

export default function Demo() {
  return (
    <div className="w-full max-w-72 rounded-2xl bg-card p-5 raised-4">
      <CurveEditor defaultValue={[0.34, 1.4, 0.5, 1]} className="max-w-none" />
    </div>
  )
}
