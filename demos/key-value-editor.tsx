import { KeyValueEditor } from "@/components/ui/key-value-editor"

export default function Demo() {
  return (
    <KeyValueEditor
      secret
      className="max-w-lg"
      defaultValue={[
        { key: "SHOP_NAME", value: "Kesar Store" },
        { key: "MAIL_FROM", value: "hello@example.com" },
        { key: "ORDER_LIMIT", value: "50" },
      ]}
    />
  )
}
