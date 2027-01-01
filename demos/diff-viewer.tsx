import { DiffViewer } from "@/components/ui/diff-viewer"

const before = `export const shop = {
  name: "Kesar Store",
  city: "Mumbai",
  currency: "INR",
  language: "en",
  tax: 18,
  open: "10:00",
  close: "20:00",
  delivery: false,
}`
const after = `export const shop = {
  name: "Kesar Store",
  city: "Mumbai",
  currency: "INR",
  language: "en",
  tax: 18,
  open: "09:30",
  close: "21:00",
  delivery: true,
  deliveryFee: 40,
}`

export default function Demo() {
  return <DiffViewer title="shop.ts" before={before} after={after} context={2} className="max-w-lg" />
}
