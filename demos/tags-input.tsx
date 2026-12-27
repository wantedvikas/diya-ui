import { TagsInput } from "@/components/ui/tags-input"

export default function Demo() {
  return (
    <div className="w-full max-w-sm">
      <TagsInput defaultValue={["design", "react"]} placeholder="Add a tag" aria-label="Tags" />
    </div>
  )
}
