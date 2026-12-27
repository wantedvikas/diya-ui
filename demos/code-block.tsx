import { CodeBlock } from "@/components/ui/code-block"

const code = `import { Button } from "@/components/ui/button"

export function Save() {
  return <Button variant="primary">Save</Button>
}`

export default function Demo() {
  return <CodeBlock title="save.tsx" lineNumbers code={code} className="max-w-lg" />
}
