import { FileUpload } from "@/components/ui/file-upload"

export default function Demo() {
  return <FileUpload accept="image/*,.pdf" maxSize={5 * 1024 * 1024} hint="Images or PDF, up to 5 MB each" className="max-w-sm" />
}
