import { Poll } from "@/components/ui/poll"

export default function Demo() {
  return (
    <Poll
      question="Which lamp next?"
      options={[{ id: "peacock", label: "Peacock", votes: 48 }, { id: "lotus", label: "Lotus", votes: 71 }, { id: "plain", label: "Plain", votes: 19 }]}
      className="max-w-sm rounded-2xl bg-card p-6 raised-4"
    />
  )
}
