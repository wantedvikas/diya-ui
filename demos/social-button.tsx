import { SocialButton } from "@/components/ui/social-button"

export default function Demo() {
  return (
    <div className="grid w-72 gap-4">
      <SocialButton provider="google" />
      <SocialButton provider="github" />
      <div className="flex justify-center gap-4 pt-1">
        <SocialButton provider="x" size="icon" />
        <SocialButton provider="discord" size="icon" />
        <SocialButton provider="figma" size="icon" />
      </div>
    </div>
  )
}
