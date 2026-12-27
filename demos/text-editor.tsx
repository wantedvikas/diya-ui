import { TextEditor } from "@/components/ui/text-editor"

const start = "<p>Hi team, the <b>new menu</b> goes live on Monday. Before that:</p><ul><li>Check the prices</li><li>Print the QR codes</li></ul>"

export default function Demo() {
  return <TextEditor defaultValue={start} aria-label="Announcement" className="max-w-lg" />
}
