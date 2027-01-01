import { Spreadsheet } from "@/components/ui/spreadsheet"

export default function Demo() {
  return (
    <Spreadsheet
      aria-label="Order"
      className="max-w-xl"
      defaultValue={[
        ["Item", "Pieces", "Price", "Total"],
        ["Brass lamp", "2", "540", "=B2*C2"],
        ["Clay diya", "12", "25", "=B3*C3"],
        ["Lamp oil", "3", "160", "=B4*C4"],
        ["", "=SUM(B2:B4)", "", "=SUM(D2:D4)"],
      ]}
    />
  )
}
