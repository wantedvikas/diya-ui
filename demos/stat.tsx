import { Stat } from "@/components/ui/stat"

export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-7 sm:grid-cols-2">
      <Stat label="Orders this week" value="1,284" change={12.4} trend={[30, 42, 38, 51, 49, 62, 74]} />
      <Stat label="Refunds" value="18" change={-8} downIsGood trend={[14, 13, 15, 11, 10, 9, 7]} />
    </div>
  )
}
