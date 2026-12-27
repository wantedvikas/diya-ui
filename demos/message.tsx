import { Avatar } from "@/components/ui/avatar"
import { Message, MessageList, MessageTyping } from "@/components/ui/message"

export default function Demo() {
  return (
    <MessageList className="w-full max-w-md">
      <Message author="Meera" time="10:02" avatar={<Avatar name="Meera Iyer" size="sm" />}>
        Is the shop open on Sunday?
      </Message>
      <Message from="me" author="You" time="10:03">
        Yes, from 11 to 6.
      </Message>
      <Message from="me">Shall I keep the blue kurta aside for you?</Message>
      <div className="flex items-end gap-3">
        <Avatar name="Meera Iyer" size="sm" />
        <MessageTyping label="Meera is typing" />
      </div>
    </MessageList>
  )
}
