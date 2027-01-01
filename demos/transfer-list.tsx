import { TransferList } from "@/components/ui/transfer-list"

const columns = ["Order number", "Customer", "City", "Amount", "Payment", "Courier", "Packed by", "Notes"].map((label) => ({ id: label, label }))

export default function Demo() {
  return <TransferList items={columns} defaultValue={["Order number", "Customer", "Amount"]} titles={["Columns", "In the report"]} className="max-w-xl" />
}
