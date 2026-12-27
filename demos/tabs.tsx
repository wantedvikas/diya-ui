import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Demo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Your name, photo and email address.</TabsContent>
      <TabsContent value="password">Change it here. You will stay signed in on this device.</TabsContent>
      <TabsContent value="billing">Your plan, card and past invoices.</TabsContent>
    </Tabs>
  )
}
