import { Terminal } from "@/components/ui/terminal"

export default function Demo() {
  return (
    <Terminal
      title="my-app"
      className="max-w-lg"
      lines={[
        { type: "in", text: "npx shadcn@latest init -d" },
        { type: "out", text: "Project ready." },
        { type: "in", text: "npx shadcn@latest add wantedvikas/diya-ui/button" },
        { type: "out", text: "Created 1 file:" },
        { type: "out", text: "  components/ui/button.tsx" },
        { type: "in", text: "npm run dev" },
      ]}
    />
  )
}
