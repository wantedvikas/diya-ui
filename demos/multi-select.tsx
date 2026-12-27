import { MultiSelect } from "@/components/ui/multi-select"

const skills = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Figma", "Python"].map((label) => ({ value: label.toLowerCase(), label }))

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <MultiSelect options={skills} defaultValue={["react", "figma"]} placeholder="Pick skills" aria-label="Skills" />
    </div>
  )
}
