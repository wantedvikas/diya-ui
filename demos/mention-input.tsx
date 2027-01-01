import { MentionInput } from "@/components/ui/mention-input"

const people = [
  { id: "asha", name: "Asha Rao", detail: "Packing" },
  { id: "kabir", name: "Kabir Shah", detail: "Support" },
  { id: "meera", name: "Meera Iyer", detail: "Delivery" },
  { id: "arjun", name: "Arjun Nair", detail: "Accounts" },
]

export default function Demo() {
  return (
    <div className="min-h-56 w-full max-w-sm">
      <MentionInput aria-label="Comment" people={people} defaultValue="@Meera Iyer can this go out today? " placeholder="Type @ to mention someone" />
      <p className="mt-2.5 text-[13px] text-muted-foreground">Type @ and a letter.</p>
    </div>
  )
}
