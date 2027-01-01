import { MatrixQuestion } from "@/components/ui/matrix-question"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <p className="font-medium">How was your order?</p>
      <MatrixQuestion
        aria-label="How was your order?"
        rows={["Packing", "Delivery time", "Help on the phone"]}
        columns={["Poor", "Fair", "Good", "Great"]}
        defaultValue={{ Packing: "Great", "Delivery time": "Good" }}
      />
    </div>
  )
}
