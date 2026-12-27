import { FileText, Folder, Image } from "lucide-react"

import { TreeView } from "@/components/ui/tree-view"

const items = [
  {
    id: "app",
    label: "app",
    icon: <Folder />,
    children: [
      { id: "layout", label: "layout.tsx", icon: <FileText /> },
      { id: "page", label: "page.tsx", icon: <FileText /> },
      { id: "blog", label: "blog", icon: <Folder />, children: [{ id: "post", label: "first-post.mdx", icon: <FileText /> }] },
    ],
  },
  { id: "public", label: "public", icon: <Folder />, children: [{ id: "logo", label: "logo.svg", icon: <Image /> }] },
  { id: "readme", label: "README.md", icon: <FileText /> },
]

export default function Demo() {
  return (
    <div className="w-full max-w-64 rounded-2xl bg-card p-3 raised-4">
      <TreeView items={items} defaultExpanded={["app"]} aria-label="Files" />
    </div>
  )
}
