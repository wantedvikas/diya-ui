import { JsonViewer } from "@/components/ui/json-viewer"

export default function Demo() {
  return (
    <JsonViewer
      className="max-w-md"
      data={{
        order: 1042,
        paid: true,
        customer: { name: "Nisha Patel", city: "Nashik", phone: null },
        items: [{ name: "Brass lamp", pieces: 2 }, { name: "Lamp oil", pieces: 1 }],
        notes: [],
      }}
    />
  )
}
